from __future__ import annotations

import secrets
from datetime import UTC, datetime, timedelta

from sqlalchemy import select
from sqlalchemy.orm import Session

from ..auth.security import (
    create_access_token,
    create_refresh_token,
    decode_token,
    hash_secret,
    verify_secret,
)
from ..core.config import settings
from ..models import PasswordResetToken, User
from ..schemas.auth import (
    ForgotPasswordRequest,
    ForgotPasswordResponse,
    LoginRequest,
    RefreshTokenRequest,
    RegisterRequest,
    ResetPasswordRequest,
    TokenResponse,
    UserPayload,
)


def _serialize_user(user: User) -> UserPayload:
    return UserPayload(
        id=user.id,
        fullName=user.full_name,
        email=user.email,
        role=user.role,
        avatarUrl=user.avatar_url,
    )


def register_user(db: Session, payload: RegisterRequest) -> TokenResponse:
    existing_user = db.scalar(select(User).where(User.email == payload.email))
    if existing_user is not None:
        raise ValueError('Email already registered')

    user = User(
        full_name=payload.fullName,
        email=payload.email,
        password_hash=hash_secret(payload.password),
        role='viewer',
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return _issue_token_pair(db, user)


def login_user(db: Session, payload: LoginRequest) -> TokenResponse:
    user = db.scalar(select(User).where(User.email == payload.email, User.is_active.is_(True)))
    if user is None or not verify_secret(payload.password, user.password_hash):
        raise ValueError('Invalid email or password')
    return _issue_token_pair(db, user)


def refresh_user_token(db: Session, payload: RefreshTokenRequest) -> TokenResponse:
    token_payload = decode_token(payload.refreshToken, expected_type='refresh')
    user = db.get(User, int(token_payload['sub']))
    if user is None or user.refresh_token_hash is None:
        raise ValueError('Refresh token is no longer valid')
    if not verify_secret(payload.refreshToken, user.refresh_token_hash):
        raise ValueError('Refresh token is no longer valid')
    return _issue_token_pair(db, user)


def forgot_password(db: Session, payload: ForgotPasswordRequest) -> ForgotPasswordResponse:
    user = db.scalar(select(User).where(User.email == payload.email))
    if user is None:
        return ForgotPasswordResponse(message='If the account exists, a reset flow has been created.')

    raw_token = secrets.token_urlsafe(32)
    reset_record = PasswordResetToken(
        user_id=user.id,
        token_hash=hash_secret(raw_token),
        expires_at=datetime.now(UTC) + timedelta(minutes=settings.reset_token_expire_minutes),
    )
    db.add(reset_record)
    db.commit()

    preview_token = raw_token if settings.app_env != 'production' else None
    return ForgotPasswordResponse(
        message='If the account exists, a reset flow has been created.',
        previewResetToken=preview_token,
    )


def reset_password(db: Session, payload: ResetPasswordRequest) -> dict[str, str]:
    records = db.scalars(
        select(PasswordResetToken).where(PasswordResetToken.used_at.is_(None)).order_by(PasswordResetToken.created_at.desc())
    ).all()

    matched_record = next((record for record in records if verify_secret(payload.token, record.token_hash)), None)
    if matched_record is None:
        raise ValueError('Reset token is invalid')

    if matched_record.expires_at < datetime.now(UTC):
        raise ValueError('Reset token has expired')

    user = db.get(User, matched_record.user_id)
    if user is None:
        raise ValueError('User not found')

    user.password_hash = hash_secret(payload.newPassword)
    matched_record.used_at = datetime.now(UTC)
    db.commit()
    return {'message': 'Password updated successfully'}


def get_me(user: User) -> UserPayload:
    return _serialize_user(user)


def _issue_token_pair(db: Session, user: User) -> TokenResponse:
    access_token, expires_in = create_access_token(user.id, user.role)
    refresh_token = create_refresh_token(user.id, user.role)
    user.refresh_token_hash = hash_secret(refresh_token)
    db.commit()
    db.refresh(user)
    return TokenResponse(
        accessToken=access_token,
        refreshToken=refresh_token,
        expiresIn=expires_in,
        user=_serialize_user(user),
    )

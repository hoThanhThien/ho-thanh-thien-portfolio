from __future__ import annotations

from datetime import UTC, datetime, timedelta
from typing import Any

from jose import JWTError, jwt
from passlib.context import CryptContext

from ..core.config import settings

pwd_context = CryptContext(schemes=['pbkdf2_sha256'], deprecated='auto')


class TokenError(ValueError):
    pass


def hash_secret(value: str) -> str:
    return pwd_context.hash(value)


def verify_secret(plain_value: str, hashed_value: str) -> bool:
    return pwd_context.verify(plain_value, hashed_value)


def create_access_token(user_id: int, role: str) -> tuple[str, int]:
    expires_delta = timedelta(minutes=settings.access_token_expire_minutes)
    expires_at = datetime.now(UTC) + expires_delta
    payload: dict[str, Any] = {
        'sub': str(user_id),
        'role': role,
        'type': 'access',
        'exp': expires_at,
    }
    return jwt.encode(payload, settings.secret_key, algorithm=settings.algorithm), int(expires_delta.total_seconds())


def create_refresh_token(user_id: int, role: str) -> str:
    expires_at = datetime.now(UTC) + timedelta(days=settings.refresh_token_expire_days)
    payload: dict[str, Any] = {
        'sub': str(user_id),
        'role': role,
        'type': 'refresh',
        'exp': expires_at,
    }
    return jwt.encode(payload, settings.secret_key, algorithm=settings.algorithm)


def decode_token(token: str, expected_type: str) -> dict[str, Any]:
    try:
        payload = jwt.decode(token, settings.secret_key, algorithms=[settings.algorithm])
    except JWTError as error:
        raise TokenError('Invalid or expired token') from error

    if payload.get('type') != expected_type:
        raise TokenError('Token type mismatch')

    return payload

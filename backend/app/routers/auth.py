from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ..auth.deps import get_current_user
from ..database.session import get_db
from ..models import User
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
from ..services.auth_service import forgot_password, get_me, login_user, refresh_user_token, register_user, reset_password

router = APIRouter(prefix='/api/auth', tags=['auth'])


@router.post('/register', response_model=TokenResponse)
def register(payload: RegisterRequest, db: Session = Depends(get_db)) -> TokenResponse:
    return register_user(db, payload)


@router.post('/login', response_model=TokenResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)) -> TokenResponse:
    return login_user(db, payload)


@router.post('/refresh', response_model=TokenResponse)
def refresh(payload: RefreshTokenRequest, db: Session = Depends(get_db)) -> TokenResponse:
    return refresh_user_token(db, payload)


@router.post('/forgot-password', response_model=ForgotPasswordResponse)
def forgot(payload: ForgotPasswordRequest, db: Session = Depends(get_db)) -> ForgotPasswordResponse:
    return forgot_password(db, payload)


@router.post('/reset-password')
def reset(payload: ResetPasswordRequest, db: Session = Depends(get_db)) -> dict[str, str]:
    return reset_password(db, payload)


@router.get('/me', response_model=UserPayload)
def me(user: User = Depends(get_current_user)) -> UserPayload:
    return get_me(user)

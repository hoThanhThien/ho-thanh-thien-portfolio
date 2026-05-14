from __future__ import annotations

from pydantic import BaseModel, EmailStr, Field


class RegisterRequest(BaseModel):
    fullName: str = Field(min_length=2, max_length=160)
    email: EmailStr
    password: str = Field(min_length=8, max_length=64)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=64)


class RefreshTokenRequest(BaseModel):
    refreshToken: str


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    token: str
    newPassword: str = Field(min_length=8, max_length=64)


class UserPayload(BaseModel):
    id: int
    fullName: str
    email: EmailStr
    role: str
    avatarUrl: str | None = None


class TokenResponse(BaseModel):
    accessToken: str
    refreshToken: str
    tokenType: str = 'bearer'
    expiresIn: int
    user: UserPayload


class ForgotPasswordResponse(BaseModel):
    message: str
    previewResetToken: str | None = None

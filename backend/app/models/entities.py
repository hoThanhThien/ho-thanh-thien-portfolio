from __future__ import annotations

from datetime import datetime

from sqlalchemy import JSON, Boolean, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from ..database.base import Base


class TimestampMixin:
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow
    )


class User(TimestampMixin, Base):
    __tablename__ = 'users'

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    full_name: Mapped[str] = mapped_column(String(160))
    email: Mapped[str] = mapped_column(String(160), unique=True, index=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    role: Mapped[str] = mapped_column(String(40), default='viewer')
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    avatar_url: Mapped[str | None] = mapped_column(String(255), nullable=True)
    refresh_token_hash: Mapped[str | None] = mapped_column(String(255), nullable=True)


class PasswordResetToken(Base):
    __tablename__ = 'password_reset_tokens'

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey('users.id', ondelete='CASCADE'))
    token_hash: Mapped[str] = mapped_column(String(255))
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    used_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow)


class PortfolioProfile(TimestampMixin, Base):
    __tablename__ = 'portfolio_profiles'

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(160))
    display_role: Mapped[str] = mapped_column(String(160))
    role: Mapped[str] = mapped_column(String(160))
    location: Mapped[str] = mapped_column(String(160))
    email: Mapped[str] = mapped_column(String(160))
    phone: Mapped[str] = mapped_column(String(40))
    github: Mapped[str] = mapped_column(String(255))
    headline: Mapped[str] = mapped_column(Text)
    objective: Mapped[str] = mapped_column(Text)
    hero_quote: Mapped[str] = mapped_column(Text)
    availability: Mapped[str] = mapped_column(Text)
    avatar_image: Mapped[str] = mapped_column(String(255))
    avatar_alt: Mapped[str] = mapped_column(String(255))
    resume_url: Mapped[str] = mapped_column(String(255))
    social_links: Mapped[list[dict[str, str]]] = mapped_column(JSON, default=list)
    metrics: Mapped[list[dict[str, str]]] = mapped_column(JSON, default=list)
    seo_title: Mapped[str] = mapped_column(String(255))
    seo_description: Mapped[str] = mapped_column(Text)
    seo_keywords: Mapped[list[str]] = mapped_column(JSON, default=list)


class SkillCategory(TimestampMixin, Base):
    __tablename__ = 'skill_categories'

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    category: Mapped[str] = mapped_column(String(120))
    items: Mapped[list[str]] = mapped_column(JSON, default=list)
    order_index: Mapped[int] = mapped_column(Integer, default=0)


class Achievement(TimestampMixin, Base):
    __tablename__ = 'achievements'

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    title: Mapped[str] = mapped_column(String(255))
    description: Mapped[str] = mapped_column(Text)
    highlights: Mapped[list[str]] = mapped_column(JSON, default=list)
    year: Mapped[str] = mapped_column(String(20))
    rank: Mapped[str] = mapped_column(String(80))
    accent: Mapped[str] = mapped_column(String(40), default='gold')
    order_index: Mapped[int] = mapped_column(Integer, default=0)


class Project(TimestampMixin, Base):
    __tablename__ = 'projects'

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    slug: Mapped[str] = mapped_column(String(120), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(255))
    period: Mapped[str] = mapped_column(String(80))
    description: Mapped[str] = mapped_column(Text)
    features: Mapped[list[str]] = mapped_column(JSON, default=list)
    tech_stack: Mapped[list[str]] = mapped_column(JSON, default=list)
    demo_url: Mapped[str | None] = mapped_column(String(255), nullable=True)
    github_url: Mapped[str | None] = mapped_column(String(255), nullable=True)
    preview_image: Mapped[str] = mapped_column(String(255))
    gallery_images: Mapped[list[str]] = mapped_column(JSON, default=list)
    style: Mapped[str] = mapped_column(String(80), default='cinematic')
    order_index: Mapped[int] = mapped_column(Integer, default=0)


class EducationRecord(TimestampMixin, Base):
    __tablename__ = 'education_records'

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    institution: Mapped[str] = mapped_column(String(255))
    degree: Mapped[str] = mapped_column(String(255))
    period: Mapped[str] = mapped_column(String(80))
    gpa: Mapped[str] = mapped_column(String(20))
    extra: Mapped[str] = mapped_column(Text)
    order_index: Mapped[int] = mapped_column(Integer, default=0)


class ExperienceRecord(TimestampMixin, Base):
    __tablename__ = 'experience_records'

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    period: Mapped[str] = mapped_column(String(80))
    role: Mapped[str] = mapped_column(String(255))
    company: Mapped[str] = mapped_column(String(255))
    summary: Mapped[str] = mapped_column(Text)
    order_index: Mapped[int] = mapped_column(Integer, default=0)


class MediaAsset(TimestampMixin, Base):
    __tablename__ = 'media_assets'

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    kind: Mapped[str] = mapped_column(String(40))
    file_name: Mapped[str] = mapped_column(String(255))
    file_path: Mapped[str] = mapped_column(Text)
    url: Mapped[str] = mapped_column(Text)
    related_project_id: Mapped[int | None] = mapped_column(Integer, nullable=True)
    uploaded_by_user_id: Mapped[int | None] = mapped_column(Integer, nullable=True)

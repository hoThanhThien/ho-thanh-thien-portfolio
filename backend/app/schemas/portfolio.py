from __future__ import annotations

from pydantic import BaseModel, Field


class AvatarPayload(BaseModel):
    image: str
    alt: str


class SocialLinkPayload(BaseModel):
    label: str
    href: str


class MetricPayload(BaseModel):
    value: str
    label: str


class IdentityPayload(BaseModel):
    name: str
    displayRole: str
    role: str
    location: str
    email: str
    phone: str
    github: str
    headline: str
    objective: str
    heroQuote: str
    availability: str
    avatar: AvatarPayload
    resumeUrl: str
    socialLinks: list[SocialLinkPayload]


class SkillCategoryPayload(BaseModel):
    id: int | None = None
    category: str
    items: list[str]


class AchievementPayload(BaseModel):
    id: int | None = None
    title: str
    description: str
    highlights: list[str]
    year: str
    rank: str
    accent: str = 'gold'


class ProjectPayload(BaseModel):
    id: int | None = None
    slug: str
    name: str
    period: str
    description: str
    features: list[str]
    techStack: list[str]
    demoUrl: str | None = None
    githubUrl: str | None = None
    previewImage: str
    galleryImages: list[str] = Field(default_factory=list)
    style: str = 'cinematic'


class EducationPayload(BaseModel):
    id: int | None = None
    institution: str
    degree: str
    period: str
    gpa: str
    extra: str


class ExperiencePayload(BaseModel):
    id: int | None = None
    period: str
    role: str
    company: str
    summary: str


class SeoPayload(BaseModel):
    title: str
    description: str
    keywords: list[str]


class PortfolioPayload(BaseModel):
    identity: IdentityPayload
    metrics: list[MetricPayload]
    skills: list[SkillCategoryPayload]
    achievements: list[AchievementPayload]
    projects: list[ProjectPayload]
    education: list[EducationPayload]
    experiences: list[ExperiencePayload]
    seo: SeoPayload


class AnalyticsPoint(BaseModel):
    label: str
    value: int
    tone: str


class DashboardOverviewPayload(BaseModel):
    portfolio: PortfolioPayload
    analytics: list[AnalyticsPoint]


class UploadResponse(BaseModel):
    fileName: str
    url: str
    kind: str

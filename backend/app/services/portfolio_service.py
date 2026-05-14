from __future__ import annotations

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from ..models import Achievement, EducationRecord, ExperienceRecord, PortfolioProfile, Project, SkillCategory
from ..schemas.common import PaginationMeta, ProjectListResponse
from ..schemas.portfolio import (
    AchievementPayload,
    AnalyticsPoint,
    DashboardOverviewPayload,
    EducationPayload,
    ExperiencePayload,
    IdentityPayload,
    MetricPayload,
    PortfolioPayload,
    ProjectPayload,
    SeoPayload,
    SkillCategoryPayload,
)
from ..utils.pagination import build_pagination_meta


def _serialize_profile(profile: PortfolioProfile) -> IdentityPayload:
    return IdentityPayload(
        name=profile.name,
        displayRole=profile.display_role,
        role=profile.role,
        location=profile.location,
        email=profile.email,
        phone=profile.phone,
        github=profile.github,
        headline=profile.headline,
        objective=profile.objective,
        heroQuote=profile.hero_quote,
        availability=profile.availability,
        avatar={'image': profile.avatar_image, 'alt': profile.avatar_alt},
        resumeUrl=profile.resume_url,
        socialLinks=profile.social_links,
    )


def _serialize_project(project: Project) -> ProjectPayload:
    return ProjectPayload(
        id=project.id,
        slug=project.slug,
        name=project.name,
        period=project.period,
        description=project.description,
        features=project.features,
        techStack=project.tech_stack,
        demoUrl=project.demo_url,
        githubUrl=project.github_url,
        previewImage=project.preview_image,
        galleryImages=project.gallery_images,
        style=project.style,
    )


def get_portfolio_profile(db: Session) -> PortfolioProfile:
    profile = db.scalar(select(PortfolioProfile).limit(1))
    if profile is None:
        raise ValueError('Portfolio profile not initialized')
    return profile


def build_portfolio_payload(db: Session) -> PortfolioPayload:
    profile = get_portfolio_profile(db)
    skills = db.scalars(select(SkillCategory).order_by(SkillCategory.order_index.asc())).all()
    achievements = db.scalars(select(Achievement).order_by(Achievement.order_index.asc())).all()
    projects = db.scalars(select(Project).order_by(Project.order_index.asc())).all()
    education = db.scalars(select(EducationRecord).order_by(EducationRecord.order_index.asc())).all()
    experiences = db.scalars(select(ExperienceRecord).order_by(ExperienceRecord.order_index.asc())).all()

    return PortfolioPayload(
        identity=_serialize_profile(profile),
        metrics=[MetricPayload.model_validate(item) for item in profile.metrics],
        skills=[SkillCategoryPayload(id=item.id, category=item.category, items=item.items) for item in skills],
        achievements=[
            AchievementPayload(
                id=item.id,
                title=item.title,
                description=item.description,
                highlights=item.highlights,
                year=item.year,
                rank=item.rank,
                accent=item.accent,
            )
            for item in achievements
        ],
        projects=[_serialize_project(item) for item in projects],
        education=[
            EducationPayload(
                id=item.id,
                institution=item.institution,
                degree=item.degree,
                period=item.period,
                gpa=item.gpa,
                extra=item.extra,
            )
            for item in education
        ],
        experiences=[
            ExperiencePayload(
                id=item.id,
                period=item.period,
                role=item.role,
                company=item.company,
                summary=item.summary,
            )
            for item in experiences
        ],
        seo=SeoPayload(
            title=profile.seo_title,
            description=profile.seo_description,
            keywords=profile.seo_keywords,
        ),
    )


def update_identity(db: Session, payload: IdentityPayload) -> IdentityPayload:
    profile = get_portfolio_profile(db)
    profile.name = payload.name
    profile.display_role = payload.displayRole
    profile.role = payload.role
    profile.location = payload.location
    profile.email = payload.email
    profile.phone = payload.phone
    profile.github = payload.github
    profile.headline = payload.headline
    profile.objective = payload.objective
    profile.hero_quote = payload.heroQuote
    profile.availability = payload.availability
    profile.avatar_image = payload.avatar.image
    profile.avatar_alt = payload.avatar.alt
    profile.resume_url = payload.resumeUrl
    profile.social_links = [link.model_dump() for link in payload.socialLinks]
    db.commit()
    db.refresh(profile)
    return _serialize_profile(profile)


def update_metrics(db: Session, metrics: list[MetricPayload]) -> list[MetricPayload]:
    profile = get_portfolio_profile(db)
    profile.metrics = [item.model_dump() for item in metrics]
    db.commit()
    db.refresh(profile)
    return [MetricPayload.model_validate(item) for item in profile.metrics]


def update_seo(db: Session, seo: SeoPayload) -> SeoPayload:
    profile = get_portfolio_profile(db)
    profile.seo_title = seo.title
    profile.seo_description = seo.description
    profile.seo_keywords = seo.keywords
    db.commit()
    db.refresh(profile)
    return SeoPayload(title=profile.seo_title, description=profile.seo_description, keywords=profile.seo_keywords)


def list_projects(db: Session, page: int = 1, page_size: int = 10) -> ProjectListResponse:
    total_items = db.scalar(select(func.count()).select_from(Project)) or 0
    projects = db.scalars(
        select(Project)
        .order_by(Project.order_index.asc())
        .offset((page - 1) * page_size)
        .limit(page_size)
    ).all()
    meta = PaginationMeta.model_validate(build_pagination_meta(page, page_size, total_items))
    return ProjectListResponse(items=[_serialize_project(item) for item in projects], meta=meta)


def create_project(db: Session, payload: ProjectPayload) -> ProjectPayload:
    order_index = db.scalar(select(func.count()).select_from(Project)) or 0
    record = Project(
        slug=payload.slug,
        name=payload.name,
        period=payload.period,
        description=payload.description,
        features=payload.features,
        tech_stack=payload.techStack,
        demo_url=payload.demoUrl,
        github_url=payload.githubUrl,
        preview_image=payload.previewImage,
        gallery_images=payload.galleryImages,
        style=payload.style,
        order_index=order_index,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return _serialize_project(record)


def update_project(db: Session, project_id: int, payload: ProjectPayload) -> ProjectPayload:
    record = db.get(Project, project_id)
    if record is None:
        raise ValueError('Project not found')
    record.slug = payload.slug
    record.name = payload.name
    record.period = payload.period
    record.description = payload.description
    record.features = payload.features
    record.tech_stack = payload.techStack
    record.demo_url = payload.demoUrl
    record.github_url = payload.githubUrl
    record.preview_image = payload.previewImage
    record.gallery_images = payload.galleryImages
    record.style = payload.style
    db.commit()
    db.refresh(record)
    return _serialize_project(record)


def delete_project(db: Session, project_id: int) -> None:
    record = db.get(Project, project_id)
    if record is None:
        raise ValueError('Project not found')
    db.delete(record)
    db.commit()


def list_skill_categories(db: Session) -> list[SkillCategoryPayload]:
    skills = db.scalars(select(SkillCategory).order_by(SkillCategory.order_index.asc())).all()
    return [SkillCategoryPayload(id=item.id, category=item.category, items=item.items) for item in skills]


def create_skill_category(db: Session, payload: SkillCategoryPayload) -> SkillCategoryPayload:
    order_index = db.scalar(select(func.count()).select_from(SkillCategory)) or 0
    record = SkillCategory(category=payload.category, items=payload.items, order_index=order_index)
    db.add(record)
    db.commit()
    db.refresh(record)
    return SkillCategoryPayload(id=record.id, category=record.category, items=record.items)


def update_skill_category(db: Session, skill_id: int, payload: SkillCategoryPayload) -> SkillCategoryPayload:
    record = db.get(SkillCategory, skill_id)
    if record is None:
        raise ValueError('Skill category not found')
    record.category = payload.category
    record.items = payload.items
    db.commit()
    db.refresh(record)
    return SkillCategoryPayload(id=record.id, category=record.category, items=record.items)


def delete_skill_category(db: Session, skill_id: int) -> None:
    record = db.get(SkillCategory, skill_id)
    if record is None:
        raise ValueError('Skill category not found')
    db.delete(record)
    db.commit()


def list_experiences(db: Session) -> list[ExperiencePayload]:
    experiences = db.scalars(select(ExperienceRecord).order_by(ExperienceRecord.order_index.asc())).all()
    return [
        ExperiencePayload(id=item.id, period=item.period, role=item.role, company=item.company, summary=item.summary)
        for item in experiences
    ]


def create_experience(db: Session, payload: ExperiencePayload) -> ExperiencePayload:
    order_index = db.scalar(select(func.count()).select_from(ExperienceRecord)) or 0
    record = ExperienceRecord(
        period=payload.period,
        role=payload.role,
        company=payload.company,
        summary=payload.summary,
        order_index=order_index,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return ExperiencePayload(id=record.id, period=record.period, role=record.role, company=record.company, summary=record.summary)


def update_experience(db: Session, experience_id: int, payload: ExperiencePayload) -> ExperiencePayload:
    record = db.get(ExperienceRecord, experience_id)
    if record is None:
        raise ValueError('Experience not found')
    record.period = payload.period
    record.role = payload.role
    record.company = payload.company
    record.summary = payload.summary
    db.commit()
    db.refresh(record)
    return ExperiencePayload(id=record.id, period=record.period, role=record.role, company=record.company, summary=record.summary)


def delete_experience(db: Session, experience_id: int) -> None:
    record = db.get(ExperienceRecord, experience_id)
    if record is None:
        raise ValueError('Experience not found')
    db.delete(record)
    db.commit()


def replace_achievements(db: Session, achievements: list[AchievementPayload]) -> list[AchievementPayload]:
    db.query(Achievement).delete()
    for index, item in enumerate(achievements):
        db.add(
            Achievement(
                title=item.title,
                description=item.description,
                highlights=item.highlights,
                year=item.year,
                rank=item.rank,
                accent=item.accent,
                order_index=index,
            )
        )
    db.commit()
    return [
        AchievementPayload(id=item.id, title=item.title, description=item.description, highlights=item.highlights, year=item.year, rank=item.rank, accent=item.accent)
        for item in db.scalars(select(Achievement).order_by(Achievement.order_index.asc())).all()
    ]


def replace_education(db: Session, education_items: list[EducationPayload]) -> list[EducationPayload]:
    db.query(EducationRecord).delete()
    for index, item in enumerate(education_items):
        db.add(
            EducationRecord(
                institution=item.institution,
                degree=item.degree,
                period=item.period,
                gpa=item.gpa,
                extra=item.extra,
                order_index=index,
            )
        )
    db.commit()
    return [
        EducationPayload(id=item.id, institution=item.institution, degree=item.degree, period=item.period, gpa=item.gpa, extra=item.extra)
        for item in db.scalars(select(EducationRecord).order_by(EducationRecord.order_index.asc())).all()
    ]


def get_dashboard_overview(db: Session) -> DashboardOverviewPayload:
    portfolio = build_portfolio_payload(db)
    analytics = [
        AnalyticsPoint(label='Projects', value=len(portfolio.projects), tone='blue'),
        AnalyticsPoint(label='Skill Categories', value=len(portfolio.skills), tone='violet'),
        AnalyticsPoint(label='Achievements', value=len(portfolio.achievements), tone='amber'),
        AnalyticsPoint(label='Experience Entries', value=len(portfolio.experiences), tone='emerald'),
    ]
    return DashboardOverviewPayload(portfolio=portfolio, analytics=analytics)

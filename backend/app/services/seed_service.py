from __future__ import annotations

import json
from pathlib import Path

from sqlalchemy import select
from sqlalchemy.orm import Session

from ..auth.security import hash_secret
from ..database import Base, engine, initialize_storage
from ..models import Achievement, EducationRecord, ExperienceRecord, PortfolioProfile, Project, SkillCategory, User

REPO_ROOT = Path(__file__).resolve().parents[3]
PROFILE_SEED_PATH = REPO_ROOT / 'shared' / 'profile.json'


def bootstrap_application() -> None:
    initialize_storage()
    Base.metadata.create_all(bind=engine)

    from ..database.session import SessionLocal

    with SessionLocal() as session:
        _seed_portfolio_if_empty(session)
        _seed_admin_if_empty(session)


def _seed_portfolio_if_empty(db: Session) -> None:
    existing_profile = db.scalar(select(PortfolioProfile).limit(1))
    if existing_profile is not None:
        return

    payload = json.loads(PROFILE_SEED_PATH.read_text(encoding='utf-8'))
    identity = payload['identity']
    profile = PortfolioProfile(
        name=identity['name'],
        display_role=identity['displayRole'],
        role=identity['role'],
        location=identity['location'],
        email=identity['email'],
        phone=identity['phone'],
        github=identity['github'],
        headline=identity['headline'],
        objective=identity['objective'],
        hero_quote=identity['heroQuote'],
        availability=identity['availability'],
        avatar_image=identity['avatar']['image'],
        avatar_alt=identity['avatar']['alt'],
        resume_url=identity['resumeUrl'],
        social_links=identity['socialLinks'],
        metrics=payload['metrics'],
        seo_title=payload['seo']['title'],
        seo_description=payload['seo']['description'],
        seo_keywords=payload['seo']['keywords'],
    )
    db.add(profile)
    db.flush()

    for index, skill in enumerate(payload['skills']):
        db.add(SkillCategory(category=skill['category'], items=skill['items'], order_index=index))

    for index, achievement in enumerate(payload['achievements']):
        db.add(
            Achievement(
                title=achievement['title'],
                description=achievement['description'],
                highlights=achievement['highlights'],
                year=achievement['year'],
                rank=achievement['rank'],
                accent=achievement.get('accent', 'gold'),
                order_index=index,
            )
        )

    for index, project in enumerate(payload['projects']):
        db.add(
            Project(
                slug=project['slug'],
                name=project['name'],
                period=project['period'],
                description=project['description'],
                features=project['features'],
                tech_stack=project['techStack'],
                demo_url=project.get('demoUrl') or None,
                github_url=project.get('githubUrl') or None,
                preview_image=project['previewImage'],
                gallery_images=project.get('galleryImages', [project['previewImage']]),
                style=project.get('style', 'cinematic'),
                order_index=index,
            )
        )

    for index, education in enumerate(payload['education']):
        db.add(
            EducationRecord(
                institution=education['institution'],
                degree=education['degree'],
                period=education['period'],
                gpa=education['gpa'],
                extra=education['extra'],
                order_index=index,
            )
        )

    for index, experience in enumerate(payload['experiences']):
        db.add(
            ExperienceRecord(
                period=experience['period'],
                role=experience['role'],
                company=experience['company'],
                summary=experience['summary'],
                order_index=index,
            )
        )

    db.commit()


def _seed_admin_if_empty(db: Session) -> None:
    payload = json.loads(PROFILE_SEED_PATH.read_text(encoding='utf-8'))
    admin_seed = payload['adminSeed']

    existing_admin = db.scalar(select(User).where(User.email == admin_seed['email']))
    if existing_admin is not None:
        return

    db.add(
        User(
            full_name='Portfolio Admin',
            email=admin_seed['email'],
            password_hash=hash_secret(admin_seed['password']),
            role=admin_seed.get('role', 'admin'),
            is_active=True,
            avatar_url=payload['identity']['avatar']['image'],
        )
    )
    db.commit()

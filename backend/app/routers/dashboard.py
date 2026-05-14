from __future__ import annotations

from fastapi import APIRouter, Depends, File, Query, UploadFile
from sqlalchemy.orm import Session

from ..auth.deps import require_admin
from ..database.session import get_db
from ..models import User
from ..schemas.common import ProjectListResponse
from ..schemas.portfolio import (
    AchievementPayload,
    DashboardOverviewPayload,
    EducationPayload,
    ExperiencePayload,
    IdentityPayload,
    MetricPayload,
    ProjectPayload,
    SeoPayload,
    SkillCategoryPayload,
    UploadResponse,
)
from ..services.portfolio_service import (
    create_experience,
    create_project,
    create_skill_category,
    delete_experience,
    delete_project,
    delete_skill_category,
    get_dashboard_overview,
    list_experiences,
    list_projects,
    list_skill_categories,
    replace_achievements,
    replace_education,
    update_experience,
    update_identity,
    update_metrics,
    update_project,
    update_seo,
    update_skill_category,
)
from ..services.upload_service import save_upload

router = APIRouter(prefix='/api/dashboard', tags=['dashboard'])


@router.get('/overview', response_model=DashboardOverviewPayload)
def overview(_: User = Depends(require_admin), db: Session = Depends(get_db)) -> DashboardOverviewPayload:
    return get_dashboard_overview(db)


@router.put('/profile', response_model=IdentityPayload)
def save_profile_identity(
    payload: IdentityPayload,
    _: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> IdentityPayload:
    return update_identity(db, payload)


@router.put('/metrics', response_model=list[MetricPayload])
def save_metrics(
    payload: list[MetricPayload],
    _: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> list[MetricPayload]:
    return update_metrics(db, payload)


@router.put('/seo', response_model=SeoPayload)
def save_seo(payload: SeoPayload, _: User = Depends(require_admin), db: Session = Depends(get_db)) -> SeoPayload:
    return update_seo(db, payload)


@router.get('/projects', response_model=ProjectListResponse)
def dashboard_projects(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=50),
    _: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> ProjectListResponse:
    return list_projects(db, page=page, page_size=page_size)


@router.post('/projects', response_model=ProjectPayload)
def add_project(payload: ProjectPayload, _: User = Depends(require_admin), db: Session = Depends(get_db)) -> ProjectPayload:
    return create_project(db, payload)


@router.put('/projects/{project_id}', response_model=ProjectPayload)
def edit_project(
    project_id: int,
    payload: ProjectPayload,
    _: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> ProjectPayload:
    return update_project(db, project_id, payload)


@router.delete('/projects/{project_id}')
def remove_project(project_id: int, _: User = Depends(require_admin), db: Session = Depends(get_db)) -> dict[str, str]:
    delete_project(db, project_id)
    return {'message': 'Project deleted'}


@router.get('/skills', response_model=list[SkillCategoryPayload])
def dashboard_skills(_: User = Depends(require_admin), db: Session = Depends(get_db)) -> list[SkillCategoryPayload]:
    return list_skill_categories(db)


@router.post('/skills', response_model=SkillCategoryPayload)
def add_skill(payload: SkillCategoryPayload, _: User = Depends(require_admin), db: Session = Depends(get_db)) -> SkillCategoryPayload:
    return create_skill_category(db, payload)


@router.put('/skills/{skill_id}', response_model=SkillCategoryPayload)
def edit_skill(
    skill_id: int,
    payload: SkillCategoryPayload,
    _: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> SkillCategoryPayload:
    return update_skill_category(db, skill_id, payload)


@router.delete('/skills/{skill_id}')
def remove_skill(skill_id: int, _: User = Depends(require_admin), db: Session = Depends(get_db)) -> dict[str, str]:
    delete_skill_category(db, skill_id)
    return {'message': 'Skill category deleted'}


@router.get('/experiences', response_model=list[ExperiencePayload])
def dashboard_experiences(_: User = Depends(require_admin), db: Session = Depends(get_db)) -> list[ExperiencePayload]:
    return list_experiences(db)


@router.post('/experiences', response_model=ExperiencePayload)
def add_experience(
    payload: ExperiencePayload,
    _: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> ExperiencePayload:
    return create_experience(db, payload)


@router.put('/experiences/{experience_id}', response_model=ExperiencePayload)
def edit_experience(
    experience_id: int,
    payload: ExperiencePayload,
    _: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> ExperiencePayload:
    return update_experience(db, experience_id, payload)


@router.delete('/experiences/{experience_id}')
def remove_experience(
    experience_id: int,
    _: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> dict[str, str]:
    delete_experience(db, experience_id)
    return {'message': 'Experience deleted'}


@router.put('/achievements', response_model=list[AchievementPayload])
def save_achievements(
    payload: list[AchievementPayload],
    _: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> list[AchievementPayload]:
    return replace_achievements(db, payload)


@router.put('/education', response_model=list[EducationPayload])
def save_education(
    payload: list[EducationPayload],
    _: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> list[EducationPayload]:
    return replace_education(db, payload)


@router.post('/uploads/avatar', response_model=UploadResponse)
def upload_avatar(
    file: UploadFile = File(...),
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> UploadResponse:
    return save_upload(db, file, kind='avatar', current_user=current_user)


@router.post('/uploads/project-image', response_model=UploadResponse)
def upload_project_image(
    file: UploadFile = File(...),
    projectId: int | None = Query(default=None),
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> UploadResponse:
    return save_upload(db, file, kind='project', current_user=current_user, related_project_id=projectId)

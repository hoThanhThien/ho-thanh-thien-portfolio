from __future__ import annotations

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from ..database.session import get_db
from ..schemas.common import ProjectListResponse
from ..schemas.portfolio import PortfolioPayload
from ..services.portfolio_service import build_portfolio_payload, list_projects

router = APIRouter(prefix='/api', tags=['public'])


@router.get('/portfolio', response_model=PortfolioPayload)
def get_portfolio(db: Session = Depends(get_db)) -> PortfolioPayload:
    return build_portfolio_payload(db)


@router.get('/projects', response_model=ProjectListResponse)
def get_projects(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=50),
    db: Session = Depends(get_db),
) -> ProjectListResponse:
    return list_projects(db, page=page, page_size=page_size)

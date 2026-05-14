from __future__ import annotations

from pydantic import BaseModel

from .portfolio import ProjectPayload


class PaginationMeta(BaseModel):
    page: int
    pageSize: int
    totalItems: int
    totalPages: int


class ProjectListResponse(BaseModel):
    items: list[ProjectPayload]
    meta: PaginationMeta

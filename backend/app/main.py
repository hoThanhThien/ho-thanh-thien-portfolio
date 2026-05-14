from __future__ import annotations

import os
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from .core.config import settings
from .middleware.exception_handlers import register_exception_handlers
from .routers.auth import router as auth_router
from .routers.dashboard import router as dashboard_router
from .routers.health import router as health_router
from .routers.public import router as public_router
from .services.seed_service import bootstrap_application


@asynccontextmanager
async def lifespan(_: FastAPI):
    bootstrap_application()
    yield

app = FastAPI(title=settings.app_name, version='2.0.0', lifespan=lifespan)

frontend_origin = os.getenv('FRONTEND_ORIGIN', settings.frontend_origin)
allow_origins = [frontend_origin] if frontend_origin != '*' else ['*']

app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


register_exception_handlers(app)

uploads_dir = Path(settings.uploads_dir)
uploads_dir.mkdir(parents=True, exist_ok=True)
app.mount('/uploads', StaticFiles(directory=uploads_dir), name='uploads')

app.include_router(health_router)
app.include_router(public_router)
app.include_router(auth_router)
app.include_router(dashboard_router)


@app.get('/')
def root() -> dict[str, str]:
    return {'message': settings.app_name, 'docs': '/docs'}

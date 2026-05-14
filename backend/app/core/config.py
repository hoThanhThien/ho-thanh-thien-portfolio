from __future__ import annotations

from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_ROOT = Path(__file__).resolve().parents[2]
REPO_ROOT = BACKEND_ROOT.parent
DEFAULT_SQLITE_PATH = REPO_ROOT / 'data' / 'portfolio.db'


class Settings(BaseSettings):
    app_name: str = 'Ho Thanh Thien Portfolio API'
    app_env: str = 'development'
    api_prefix: str = '/api'
    secret_key: str = 'change-this-secret-in-production'
    algorithm: str = 'HS256'
    access_token_expire_minutes: int = 30
    refresh_token_expire_days: int = 7
    reset_token_expire_minutes: int = 30
    database_url: str = f"sqlite:///{DEFAULT_SQLITE_PATH.resolve().as_posix()}"
    frontend_origin: str = 'http://localhost:3000'
    uploads_dir: str = str(BACKEND_ROOT / 'uploads')
    storage_backend: str = 'local'
    storage_bucket: str | None = None
    storage_region: str | None = None
    storage_endpoint_url: str | None = None
    storage_access_key_id: str | None = None
    storage_secret_access_key: str | None = None
    storage_public_base_url: str | None = None
    storage_prefix: str = 'portfolio'
    storage_force_path_style: bool = False

    model_config = SettingsConfigDict(
        env_file=str(BACKEND_ROOT / '.env'),
        env_file_encoding='utf-8',
        extra='ignore',
    )


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()


settings = get_settings()

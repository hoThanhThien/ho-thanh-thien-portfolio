from __future__ import annotations

from io import BytesIO
from pathlib import Path
from urllib.parse import quote
from uuid import uuid4

import boto3
from botocore.config import Config as BotoConfig
from fastapi import UploadFile
from sqlalchemy.orm import Session

from ..core.config import settings
from ..models import MediaAsset, User
from ..schemas.portfolio import UploadResponse

ALLOWED_EXTENSIONS = {'.png', '.jpg', '.jpeg', '.webp', '.gif', '.mp4'}


def _build_object_key(kind: str, file_name: str) -> str:
    prefix = settings.storage_prefix.strip('/ ')
    parts = [segment for segment in (prefix, kind, file_name) if segment]
    return '/'.join(parts)


def _build_public_url(key: str) -> str:
    if settings.storage_public_base_url:
        return f"{settings.storage_public_base_url.rstrip('/')}/{quote(key)}"

    if settings.storage_endpoint_url and settings.storage_bucket:
        return f"{settings.storage_endpoint_url.rstrip('/')}/{settings.storage_bucket}/{quote(key)}"

    bucket = settings.storage_bucket
    region = settings.storage_region or 'us-east-1'
    if not bucket:
        raise RuntimeError('STORAGE_BUCKET is required for object storage uploads')
    if region == 'us-east-1':
        return f"https://{bucket}.s3.amazonaws.com/{quote(key)}"
    return f"https://{bucket}.s3.{region}.amazonaws.com/{quote(key)}"


def _upload_to_object_storage(file_bytes: bytes, key: str, content_type: str | None) -> tuple[str, str]:
    if not settings.storage_bucket:
        raise RuntimeError('STORAGE_BUCKET is required when STORAGE_BACKEND=s3')
    if not settings.storage_access_key_id or not settings.storage_secret_access_key:
        raise RuntimeError('Object storage credentials are missing')

    client = boto3.client(
        's3',
        region_name=settings.storage_region,
        endpoint_url=settings.storage_endpoint_url,
        aws_access_key_id=settings.storage_access_key_id,
        aws_secret_access_key=settings.storage_secret_access_key,
        config=BotoConfig(s3={'addressing_style': 'path' if settings.storage_force_path_style else 'auto'}),
    )
    extra_args = {'ContentType': content_type or 'application/octet-stream'}
    client.upload_fileobj(BytesIO(file_bytes), settings.storage_bucket, key, ExtraArgs=extra_args)
    return key, _build_public_url(key)


def _save_locally(file_bytes: bytes, kind: str, file_name: str) -> tuple[str, str]:
    upload_dir = Path(settings.uploads_dir) / kind
    upload_dir.mkdir(parents=True, exist_ok=True)
    destination = upload_dir / file_name
    destination.write_bytes(file_bytes)
    return str(destination), f"/uploads/{kind}/{file_name}"


def save_upload(db: Session, file: UploadFile, kind: str, current_user: User, related_project_id: int | None = None) -> UploadResponse:
    extension = Path(file.filename or '').suffix.lower()
    if extension not in ALLOWED_EXTENSIONS:
        raise ValueError('Unsupported file type')

    file_name = f"{uuid4().hex}{extension}"
    file_bytes = file.file.read()

    if settings.storage_backend.lower() == 's3':
        storage_path, public_url = _upload_to_object_storage(
            file_bytes=file_bytes,
            key=_build_object_key(kind, file_name),
            content_type=file.content_type,
        )
    else:
        storage_path, public_url = _save_locally(file_bytes=file_bytes, kind=kind, file_name=file_name)

    asset = MediaAsset(
        kind=kind,
        file_name=file_name,
        file_path=storage_path,
        url=public_url,
        related_project_id=related_project_id,
        uploaded_by_user_id=current_user.id,
    )
    db.add(asset)
    db.commit()
    db.refresh(asset)
    return UploadResponse(fileName=asset.file_name, url=asset.url, kind=asset.kind)

# Ho Thanh Thien Portfolio

Premium portfolio platform with a cinematic React frontend, FastAPI backend, SQL database, authentication, dashboard CRUD, uploads, Docker support, and split deployment: frontend on Vercel, backend on Render.

## Structure

```text
.
|-- api/                  # Legacy Vercel Python entrypoint (unused in Render + Vercel split)
|-- backend/              # FastAPI app, auth, SQLAlchemy models, services, routers
|-- frontend/             # React + Vite + TypeScript cinematic client and dashboard
|-- shared/               # Seed content used for first bootstrap
|-- data/                 # Local SQLite database for development fallback
|-- docker-compose.yml    # Local full-stack run with PostgreSQL
|-- render.yaml           # Render backend deployment manifest
|-- .dockerignore         # Keeps Docker context clean
`-- vercel.json           # Vercel frontend-only SPA rules
```

## Features

- Public cinematic landing page with premium sections, animation, and responsive layout.
- Auth flow for admin access: register, login, refresh token, forgot password, reset password.
- Dashboard to manage identity, metrics, SEO, projects, skills, experience, achievements, education, and uploads.
- SQL persistence via SQLAlchemy with SQLite for local fallback and PostgreSQL for Docker or production.
- First-run seeding from `shared/profile.json`.

## Local Development

### Frontend

```bash
npm install --prefix frontend
npm run dev --prefix frontend
```

### Backend

```bash
py -3 -m pip install -r backend/requirements.txt
py -3 -m uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000
```

Environment defaults:

- Backend reads `backend/.env` and falls back to SQLite at `data/portfolio.db`.
- Frontend reads `frontend/.env` and points to `http://localhost:8000/api` by default when configured.

Example env files:

- `backend/.env.example`
- `frontend/.env.example`
- `backend/.env.production.render.example`
- `frontend/.env.production.vercel.example`

## API Surface

- `GET /api/health`
- `GET /api/portfolio`
- `GET /api/projects`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `GET /api/auth/me`
- `GET /api/dashboard/overview`
- Dashboard CRUD routes for profile, metrics, SEO, projects, skills, experiences, achievements, education, and uploads

## Data Flow

- `shared/profile.json` seeds the database on first boot.
- After bootstrap, the database becomes the runtime source of truth.
- Uploaded files are served from `/uploads`.

## Run With Docker

```bash
docker compose up --build
```

Services:

- Frontend: http://localhost:3000
- Backend docs: http://localhost:8000/docs
- Health check: http://localhost:8000/api/health
- Portfolio API: http://localhost:8000/api/portfolio
- PostgreSQL: localhost:5432

## Deploy Backend To Render

`render.yaml` provisions the FastAPI backend as a Python web service and exposes `/api/health` as the health check.

Render setup:

1. Push this repository to GitHub.
2. In Render, create a new `Blueprint` or `Web Service` from the repo.
3. If using Blueprint, Render will pick up `render.yaml` automatically.
4. Set the missing secret env vars from `backend/.env.example`.
5. Prefer managed PostgreSQL and S3-compatible object storage for production.

Recommended backend env values:

- `APP_ENV=production`
- `FRONTEND_ORIGIN=https://hothanhthien.dev`
- `DATABASE_URL=postgresql+psycopg://...`
- `SECRET_KEY=...`
- `STORAGE_BACKEND=s3`
- `STORAGE_BUCKET=...`
- `STORAGE_REGION=...`
- `STORAGE_ACCESS_KEY_ID=...`
- `STORAGE_SECRET_ACCESS_KEY=...`
- `STORAGE_PUBLIC_BASE_URL=https://cdn.hothanhthien.dev`

Concrete production template:

- Use `backend/.env.production.render.example` when your backend is served from `https://api.hothanhthien.dev`.

## Deploy Frontend To Vercel

`vercel.json` now builds only the React frontend and keeps the SPA fallback on `index.html`.

Vercel setup:

1. Import this repository into Vercel.
2. Keep the project root unchanged.
3. Add the frontend build env `VITE_API_BASE_URL=https://api.hothanhthien.dev/api`.
4. Deploy the project.

Concrete production template:

- Use `frontend/.env.production.vercel.example` when the public site is served from `https://hothanhthien.dev`.

CLI deploy:

```bash
npm i -g vercel
vercel
vercel --prod
```

## Connect Your Domain

1. Connect the frontend domain in Vercel.
2. Connect the API domain in Render if you want a custom backend subdomain such as `api.hothanhthien.dev`.
3. Point frontend DNS to Vercel and API DNS to Render.
4. Set `VITE_API_BASE_URL=https://api.hothanhthien.dev/api` in Vercel.
5. Set `FRONTEND_ORIGIN=https://hothanhthien.dev` in Render.
6. Redeploy both services after DNS propagation so CORS and public API URLs match the live domains.

## Domain Pattern

Recommended production mapping for this repository:

- Frontend: `https://hothanhthien.dev`
- Backend API: `https://api.hothanhthien.dev`
- Uploaded assets CDN: `https://cdn.hothanhthien.dev`

## Notes

- The seeded admin credentials come from `shared/profile.json` and should be changed immediately in production.
- `.dockerignore` excludes local build artefacts and dependencies so Docker builds stay fast and predictable.
- `api/index.py` can remain in the repository for compatibility, but it is not used when the backend is deployed on Render.

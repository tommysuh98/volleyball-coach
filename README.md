# Volleyball Coach

Personal project: upload a video of your own volleyball skill (serve, spike,
set, pass), compare it against a reference clip of high-level/pro play, and
get feedback on the differences.

Pose extraction runs client-side in the browser (MediaPipe), so raw video
never has to leave your machine for that part. The backend exists for
heavier processing (DTW alignment / future LLM feedback) via a Celery worker.

## Stack

- **Frontend**: React + Vite + TS, MediaPipe (`@mediapipe/tasks-vision`) for
  in-browser pose estimation, a small DTW implementation for aligning two
  motion sequences of different speed/length.
- **Backend API**: FastAPI
- **Auth**: Supabase Auth (JWT verified in FastAPI)
- **Task queue**: Celery + Redis
- **Object storage**: Cloudflare R2 (S3-compatible, via `boto3`)
- **Database**: Supabase Postgres
- **Hosting** (later): Railway or Fly.io

## Project layout

```
volleyball-coach/
  frontend/           React + Vite + TS app
    src/lib/           shared types, dtw.ts
    src/features/pose/     MediaPipe pose extraction (browser + Web Worker)
    src/features/compare/  alignment + comparison UI
  backend/            FastAPI + Celery, managed with uv
    src/backend/api/routes/   FastAPI routes
    src/backend/core/         settings/config
    src/backend/workers/      celery_app.py, tasks.py
  docker-compose.yml   Redis for local dev
```

## Prerequisites

- Node.js (already installed)
- [uv](https://docs.astral.sh/uv/) for Python (already installed to `~/.local/bin`,
  run `source $HOME/.local/bin/env` once per shell, or restart your terminal, to get it on PATH)
- **Docker Desktop** — not yet installed on this machine. Install it from
  https://www.docker.com/products/docker-desktop/ to run Redis locally via
  `docker compose up -d`. (Alternative: install Redis directly via Homebrew
  with `brew install redis && brew services start redis` if you'd rather skip Docker.)

## Local dev setup

1. Copy env files and fill in real values once you have Supabase/R2 accounts:
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```
   Until then, the backend runs fine with the placeholder defaults in
   `backend/src/backend/core/config.py` — you only need real values once you
   wire up auth or storage.

2. Start Redis (needed for Celery):
   ```bash
   docker compose up -d
   ```

3. Backend — install deps and run the API:
   ```bash
   cd backend
   uv sync
   uv run uvicorn backend.main:app --reload
   ```
   API is at http://localhost:8000, health check at `/health`.

4. Backend — run the Celery worker (separate terminal):
   ```bash
   cd backend
   uv run celery -A backend.workers.celery_app worker --loglevel=info
   ```

5. Frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   App is at http://localhost:5173.

## Status

Scaffold only — routing, pose extraction wiring, and the comparison UI still
need to be built. See `src/lib/dtw.ts` for the alignment algorithm and
`backend/src/backend/workers/tasks.py` for the Celery wiring sanity check.

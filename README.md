# Bharat Olympic Scout AI

AI agent platform for discovering, evaluating, and supporting India's next Olympic champions.

## Structure

- `frontend/` - Next.js 15, TypeScript, TailwindCSS dashboard
- `backend/` - FastAPI service with athlete scoring and opportunity matching stubs

## Quick Start

### Frontend

```bash
cd frontend
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Open `http://localhost:8000/docs`.

## Deployment

Recommended split:

- Frontend: Vercel
- Backend API: Railway
- Database: Supabase Postgres
- Cache/queues: Railway Redis or Upstash Redis

### Deploy Frontend to Vercel

1. Push this project to GitHub.
2. In Vercel, import the repository.
3. Set the root directory to `bharat-olympic-scout-ai/frontend`.
4. Keep the default build command: `npm run build`.
5. Add environment variables:

```bash
NEXT_PUBLIC_API_URL=https://your-railway-api-url.up.railway.app
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_if_used
```

### Deploy Backend to Railway

1. Create a new Railway project from the same GitHub repository.
2. Set the root directory to `bharat-olympic-scout-ai/backend`.
3. Use this start command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

4. Add environment variables:

```bash
FRONTEND_ORIGIN=https://your-vercel-app.vercel.app
OPENAI_API_KEY=your_openai_key
DATABASE_URL=your_supabase_postgres_url
REDIS_URL=your_redis_url
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_key
```

### Supabase Setup

Create a Supabase project, copy the Postgres connection string into `DATABASE_URL`, and later add tables for athletes, competitions, scout scores, opportunities, and growth plans.

## Environment

Copy `.env.example` to `.env.local` for the frontend and `.env` for the backend as needed.

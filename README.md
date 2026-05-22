# MaxSteel Industrial Precision

Enterprise-grade CMS and marketing site for MaxSteel industrial steel furniture.

## Architecture

```
maxsteel-industrial-precision/
├── backend/          # Express API (clean architecture, Prisma, PostgreSQL)
├── frontend/
│   └── maxsteel-cms/ # React + Vite public site + admin CMS
├── docker-compose.yml
└── .github/workflows/ci.yml
```

### Backend (`backend/src/`)

| Layer | Responsibility |
|-------|----------------|
| `routes/` | HTTP routing only |
| `controllers/` | Request/response handling |
| `services/` | Business logic |
| `repositories/` | Database access (Prisma) |
| `middleware/` | Auth, rate limits, validation, errors |
| `validators/` | Zod schemas |

### Security

- **JWT access tokens** (short-lived, in-memory on client)
- **Refresh tokens** in HttpOnly cookies with rotation on refresh
- **bcrypt** password hashing (12 rounds)
- **Helmet**, strict CORS, rate limiting, input validation (Zod)
- **RBAC**: `ADMIN` and `EDITOR` roles
- No secrets in frontend bundle (Gemini key server-side only)

## Quick Start (Development)

### Prerequisites

- Node.js 22+

### Quick start (no Docker — SQLite)

```powershell
cd backend
npm install
npm run db:reset-admin
npm run dev
```

In a **second terminal**:

```powershell
cd frontend\maxsteel-cms
npm install
npm run dev
```

Default admin: `admin@maxsteel.com` / `ChangeMe!MaxSteel2024`

### Production database (PostgreSQL + Docker)

```bash
docker compose up postgres -d
cd backend
# Set DATABASE_URL to postgresql://... in .env.local (see .env.example)
npx prisma migrate deploy
npm run db:seed
npm run dev:postgres
```

- Site: http://localhost:3000
- API: http://localhost:4000
- CMS: http://localhost:3000/cms/login

## Production (Docker)

```bash
cp backend/.env.example .env
# Set JWT_ACCESS_SECRET, JWT_REFRESH_SECRET, GEMINI_API_KEY

docker compose up -d --build
```

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for PM2, Nginx, and CI details.

## API Endpoints

| Method | Path | Auth |
|--------|------|------|
| GET | `/api/health` | Public |
| GET | `/api/ready` | Public |
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/refresh` | Cookie |
| POST | `/api/auth/logout` | Cookie |
| GET | `/api/auth/me` | Bearer |
| GET/POST | `/api/products` | Public / Admin |
| GET/POST | `/api/inquiries` | Public form / Admin |
| GET/POST | `/api/quotes` | Public form / Admin |
| GET | `/api/admin/dashboard` | Admin |
| POST | `/api/ai/*` | Mixed |

## Tests

```bash
npm test                    # root — backend + frontend
cd backend && npm test
cd frontend/maxsteel-cms && npm test
```

## Changelog (Audit Refactor)

### Security fixes
- Removed shared-secret `ADMIN_TOKEN` authentication
- Removed `localStorage` token storage (XSS risk)
- Removed query-string token on CSV export
- AI keys no longer exposed in Vite client bundle
- Production-safe error responses (no stack traces)
- Route-specific rate limits (auth, AI, public forms)

### Architecture
- Split monolithic `server/` into dedicated `backend/` with clean layers
- PostgreSQL + Prisma replacing in-memory arrays
- Centralized Zod validation
- Winston structured logging

### DevOps
- Docker Compose (Postgres + API + Nginx frontend)
- GitHub Actions CI (build, test, audit)
- PM2 ecosystem config
- Health (`/api/health`) and readiness (`/api/ready`) endpoints
- Graceful shutdown on SIGTERM/SIGINT

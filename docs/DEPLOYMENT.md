# Deployment Guide

## Environment Variables

Copy `backend/.env.example` to `backend/.env.local` (development) or inject via your secrets manager (production).

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `JWT_ACCESS_SECRET` | Yes | Min 32 characters |
| `JWT_REFRESH_SECRET` | Yes | Min 32 characters (different from access) |
| `APP_URL` | Yes | Frontend origin for CORS (e.g. `https://cms.maxsteel.com`) |
| `GEMINI_API_KEY` | No | Enables AI routes; returns 503 if missing |
| `COOKIE_SECURE` | Prod | Set `true` behind HTTPS |
| `COOKIE_SAME_SITE` | Prod | Use `strict` or `lax` |

Generate secrets:

```bash
openssl rand -base64 48
```

## Docker Compose

```bash
export JWT_ACCESS_SECRET=$(openssl rand -base64 48)
export JWT_REFRESH_SECRET=$(openssl rand -base64 48)
docker compose up -d --build
docker compose exec api npx prisma db seed
```

## PM2 (bare metal)

```bash
cd backend
npm ci
npx prisma migrate deploy
npm run build
pm2 start ecosystem.config.cjs --env production
```

## Database Migrations

```bash
cd backend
npx prisma migrate deploy   # production
npx prisma migrate dev      # development
npm run db:seed             # initial admin + sample data
```

## Nginx (without Docker frontend)

Proxy `/api` to the Node backend and serve static files from `frontend/maxsteel-cms/dist`:

```nginx
location /api/ {
    proxy_pass http://127.0.0.1:4000/api/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
}

location / {
    root /var/www/maxsteel/dist;
    try_files $uri $uri/ /index.html;
}
```

## Health Checks

- **Liveness**: `GET /api/health`
- **Readiness**: `GET /api/ready` (includes DB connectivity)

## Security Checklist

- [ ] Rotate default seed admin password immediately
- [ ] Set `COOKIE_SECURE=true` in production
- [ ] Restrict `POST /api/auth/register` (disabled in production by default)
- [ ] Use strong unique JWT secrets
- [ ] Enable HTTPS termination at load balancer
- [ ] Run `npm audit` in CI regularly

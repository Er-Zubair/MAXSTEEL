# Architecture Notes

## System Overview

```mermaid
flowchart LR
  Browser[Browser / CMS]
  Nginx[Nginx or Vite Proxy]
  API[Express API]
  DB[(PostgreSQL)]
  Gemini[Gemini API]

  Browser --> Nginx
  Nginx -->|/api| API
  API --> DB
  API --> Gemini
```

## Authentication Flow

1. **Login** — `POST /api/auth/login` validates email/password (bcrypt), returns short-lived JWT access token in JSON, sets refresh token in HttpOnly cookie (`/api/auth` path).
2. **API calls** — Frontend stores access token in memory only; sends `Authorization: Bearer <token>`.
3. **Refresh** — On 401, client calls `POST /api/auth/refresh` with cookie; server rotates refresh token and returns new access token.
4. **Logout** — Revokes refresh token server-side and clears cookie.

## Data Model

- **User** — Admin/Editor roles, bcrypt password hash
- **RefreshToken** — SHA-256 hashed token, expiry, revocation support
- **Product** — Catalog with specs array, indexes on category/featured/stock
- **Inquiry** — Contact form submissions with status workflow
- **Quote** — Quote requests with line items (QuoteItem)

## Layer Responsibilities

| Layer | Must | Must Not |
|-------|------|----------|
| Routes | Wire middleware, mount paths | Business logic |
| Controllers | Parse request, call service, format response | Direct Prisma calls |
| Services | Business rules, orchestration | HTTP details |
| Repositories | Prisma queries | Authorization decisions |

## Security Controls

- Helmet (CSP in production, HSTS via reverse proxy recommended)
- CORS allowlist (`APP_URL` only)
- Global + route-specific rate limits
- Zod validation on all mutating endpoints
- RBAC: `ADMIN` vs `EDITOR` (delete restricted to ADMIN)
- AI endpoints: length limits, JSON-only parsing for recommendations, timeouts
- Registration disabled in production

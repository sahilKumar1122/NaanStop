### NaanStop (Restaurant OS)

Monorepo for a restaurant operating system: NestJS API, Next.js web app, shared package, and Dockerized Postgres/Redis.

Links: [GitHub repository](https://github.com/sahilKumar1122/NaanStop)

## Tech Stack
- **API**: NestJS 10, Prisma 5 (PostgreSQL), Socket.IO
- **Web**: Next.js 14 (App Router), React 18, TailwindCSS, Zustand, Zod
- **Infra**: Docker Compose (Postgres, Redis)

## Repository layout
```
restraunt-os/
  apps/
    api/         # NestJS API (port 4000, prefix /api)
    web/         # Next.js Frontend (port 3000)
  packages/
    shared/      # Shared utilities/types
docker-compose.yml # Postgres + Redis (host ports 5432/6379)
```

Note: The monorepo root for running commands is the `restraunt-os` directory in this repository.

## Prerequisites
- Node.js >= 18 and npm >= 9
- Docker Desktop (Docker Compose v2)

## Quick start
```bash
# 1) Go to the monorepo root
cd restraunt-os

# 2) Install dependencies (npm preferred; pnpm also supported)
npm install

# 3) Start Postgres and Redis
npm run db:up

# 4) Configure env files (see below), then generate and migrate Prisma
npm run prisma:generate
npm run prisma:migrate

# 5) (Optional) Seed database (no-op if seed is empty)
npm run prisma:seed

# 6) Start API and Web together (dev)
npm run dev

# API: http://localhost:4000/api
# Web: http://localhost:3000
```

## Environment variables

Create `restraunt-os/apps/api/.env`:
```env
# PostgreSQL (matches docker-compose)
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/restaurant_os?schema=public"

# CORS origin for websockets and HTTP
WEB_BASE_URL="http://localhost:3000"
```

Create `restraunt-os/apps/web/.env.local`:
```env
# Point the web app to the API and Socket servers
NEXT_PUBLIC_API_URL="http://localhost:4000/api"
NEXT_PUBLIC_SOCKET_URL="http://localhost:4000"
```

## Available scripts (run from `restraunt-os`)
```json
{
  "dev": "concurrently \"npm run dev:api\" \"npm run dev:web\"",
  "dev:api": "cd apps/api && npm run start:dev",
  "dev:web": "cd apps/web && npm run dev",
  "build": "npm run build:shared && npm run build:api && npm run build:web",
  "build:shared": "cd packages/shared && npm run build",
  "build:api": "cd apps/api && npm run build",
  "build:web": "cd apps/web && npm run build",
  "test": "npm run test:shared && npm run test:api && npm run test:web",
  "lint": "npm run lint:shared && npm run lint:api && npm run lint:web",
  "db:up": "docker-compose up -d",
  "db:down": "docker-compose down",
  "db:reset": "docker-compose down -v && docker-compose up -d",
  "prisma:generate": "cd apps/api && npx prisma generate",
  "prisma:migrate": "cd apps/api && npx prisma migrate dev",
  "prisma:seed": "cd apps/api && npx prisma db seed",
  "prisma:studio": "cd apps/api && npx prisma studio"
}
```

## Services and ports
- **Web (Next.js)**: http://localhost:3000
- **API (NestJS)**: http://localhost:4000/api
- **Postgres**: localhost:5432 (db: `restaurant_os`, user: `postgres`, password: `postgres`)
- **Redis**: localhost:6379

## API overview
- Global prefix: `/api`
- Modules present: `auth`, `restaurants`, `tables`, `menus`, `orders`, `payments`, `qrcode`, `realtime`
- Example endpoints the web app uses:
  - `GET /api/restaurants/:restaurantId/menu`
  - `POST /api/orders` (body includes `type`, `restaurant`, `items`, optional `tableCode` and `customerInfo`)
  - `GET /api/orders/:orderId/status`

## Realtime (Socket.IO)
- Server gateway allows CORS from `WEB_BASE_URL`
- Server emits:
  - `order.updated` (global updates)
  - `order.updated:{orderId}` (room-scoped updates)
- Configure the web client via `NEXT_PUBLIC_SOCKET_URL`

## Prisma
- Schema: `restraunt-os/apps/api/prisma/schema.prisma`
- Commands:
  - Generate client: `npm run prisma:generate`
  - Run migrations: `npm run prisma:migrate`
  - Open studio: `npm run prisma:studio`

## Troubleshooting
- Port mismatch: ensure `NEXT_PUBLIC_API_URL` points to `http://localhost:4000/api` when the API runs on 4000.
- Socket origin: set `WEB_BASE_URL` to the exact web URL (e.g., `http://localhost:3000`).
- Database connection: confirm Docker is running and `DATABASE_URL` matches docker-compose.

## Notes
- This repository includes a secondary `apps/` at the top level with a few placeholder files; use the monorepo under `restraunt-os/` for development.
- Add a license file for your preferred license.



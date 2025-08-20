# Vánagandr Interface (Monorepo)

Single-ship, private **diegetic ship OS** for the Eclipse Shard Saga campaign.
This monorepo contains:
- `apps/bridge` — Player UI (Vanagandr OS)
- `apps/ops` — GM console (hidden, separate app)
- `packages/ui` — Shared React components
- `packages/types` — Shared TypeScript types
- `services/api` — Spring Boot API + WebSocket + Flyway migrations
- `infra/` — Docker Compose for Postgres, MinIO, Mailhog, devcontainer, CI

## Quick Start

1. **Install PNPM** (if needed): https://pnpm.io/installation
2. **Install workspace deps**:
   ```bash
   pnpm -w install
   ```
3. **Start infra** (Postgres + MinIO + Mailhog):
   ```bash
   docker compose -f infra/docker-compose.yml up -d
   ```
4. **Run API**:
   ```bash
   cd services/api
   ./gradlew bootRun
   ```
5. **Run Bridge (players)**:
   ```bash
   cd apps/bridge
   pnpm dev
   ```
6. **Run Ops (GM)**:
   ```bash
   cd apps/ops
   pnpm dev
   ```

### Default URLs
- Bridge: http://localhost:5173
- Ops:    http://localhost:5174
- API:    http://localhost:8080
- Mailhog: http://localhost:8025
- MinIO:  http://localhost:9001 (console) / 9000 (api)

## Environments
Create `.env.local` in `apps/bridge` and `apps/ops`:
```
VITE_API_BASE=http://localhost:8080
```

Create `.env` in `services/api` (or export env vars):
```
DB_URL=jdbc:postgresql://localhost:5432/vanagandr
DB_USER=postgres
DB_PASS=postgres
S3_ENDPOINT=http://localhost:9000
S3_ACCESS_KEY=minio
S3_SECRET_KEY=minio123
S3_BUCKET=vanagandr
JWT_SECRET=devlocal-change-me
```

## Notes
- DB schema uses Flyway migrations (see `services/api/src/main/resources/db/migration`).
- Shared types live in `packages/types` so apps don't drift.
- Keep GM-only features in `apps/ops` and never ship those routes in Bridge.


---

## Cloudflare ($0 hosting) — Worker API + Pages

If you want free hosting, deploy the frontends to **Cloudflare Pages** and the API to **Cloudflare Workers**:

### 1) Worker setup
```bash
cd services/worker
pnpm i
# Login once
wrangler login
# Create D1
wrangler d1 create vanagandr_db
# Apply schema
wrangler d1 execute vanagandr_db --file=schema.sql
# Create R2 bucket
wrangler r2 bucket create vanagandr-media
# Deploy
pnpm run deploy
```

Update `wrangler.toml` with your actual `database_id`.  
Set `CORS_ORIGIN` to your Pages URL later.

### 2) Frontend to Pages
Connect the repo → new Pages projects:
- `apps/bridge` (build: `pnpm -w install && pnpm -C apps/bridge build`, output: `apps/bridge/dist`)
- `apps/ops` (optional/private)

Set `VITE_API_BASE` in both frontends to your Worker route.

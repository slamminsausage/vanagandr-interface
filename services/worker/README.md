# Cloudflare Workers Service (Free Hosting)

This service exposes the API for Bridge/Ops on **Cloudflare Workers** using:
- **D1** (SQLite) for the database
- **Durable Objects** for realtime chat/dice rooms
- **R2** for media (images/audio)
- Static frontends on **Cloudflare Pages**

It mirrors the API shape we planned for Spring Boot, but designed to run on $0 Cloudflare free tiers.

## Prereqs
- `npm i -g wrangler` or `pnpm dlx wrangler`
- Cloudflare account (free)
- `wrangler login`

## First-time setup

```bash
cd services/worker

# Create D1 database
wrangler d1 create vanagandr_db
# Note the binding name and DB id from the output.

# Create R2 bucket
wrangler r2 bucket create vanagandr-media

# Publish Durable Objects + Worker
pnpm i
pnpm run deploy
```

Then set the following env vars/secrets if prompted:
- none required for local dev

## Local dev
```bash
pnpm dev
```

This runs a local worker at http://127.0.0.1:8787 with a local D1.

## Minimal Routes (MVP)
- `GET /health` → `{ ok: true, service: 'worker' }`
- `GET /bridge/sheets/:id` → read mock sheet row from D1
- `POST /bridge/sheets/:id` → update sheet (owner-only checks TBD)
- `GET /events/ws` → websocket upgrade to join a room (Durable Object)
- `POST /media/sign` → presign R2 put/get (TODO: simple directly for now)

These are stubs to prove the architecture and let the FE point at a free endpoint.

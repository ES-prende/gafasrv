# SILUETA

Hybrid virtual wardrobe platform — B2C SaaS + B2B SDK/API.
**Tagline**: Your Shape, Your Style.

See [`blueprint.md`](./blueprint.md) for the full architecture and 8-week build plan.

## Monorepo layout

```
apps/
  web/            # Next.js 15 (App Router) — SaaS frontend + API routes
  mobile/         # React Native (Expo) — Week 6
  docs/           # API & SDK docs — Week 7
backend/          # FastAPI (Python 3.11) — ML processing
packages/
  shared-types/   # Shared TS types
  sdk/            # @silueta/sdk — retailer SDK (Week 7)
infra/            # Docker, terraform, scripts
```

## Prerequisites

- Node 20+ (`.nvmrc`)
- pnpm 10 (`corepack enable`)
- Python 3.11
- Docker (optional, for backend)

## Quick start

```bash
# install all JS deps
pnpm install

# web (http://localhost:3000)
pnpm --filter @silueta/web dev

# backend (http://localhost:8000)
cd backend
python3.11 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

Copy `.env.example` to `.env.local` (web) and `.env` (backend). Required keys:
Clerk, Supabase `DATABASE_URL`, AWS S3, `ANTHROPIC_API_KEY`.

## Common tasks

```bash
pnpm dev           # all apps in parallel (turbo)
pnpm build         # production build
pnpm typecheck
pnpm lint
pnpm test:unit
pnpm test:e2e
```

## Build order

Follows blueprint §12: Week 1 foundation → Week 2 body scan → Week 3 wardrobe → Week 4 try-on/AI → Week 5 organization/looks → Week 6 social/mobile → Week 7 SDK/launch → Week 8 polish.

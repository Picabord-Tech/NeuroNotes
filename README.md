# NeuroNotes v2

> Enterprise-ready AI collaboration platform — Modular Monolith architecture.

## Architecture

This repository is a **pnpm workspace monorepo** managed by **Turborepo**.

```
apps/api          → Fastify backend (TypeScript)
apps/web          → React frontend (Vite + TypeScript)
packages/         → Shared packages (types, config, prompts)
infrastructure/   → Docker, deployment, scripts
docs/             → Architecture documentation
```

## Quick Start

```bash
# Prerequisites: Node.js ≥ 20, pnpm ≥ 9, Docker

pnpm install
cp .env.example .env
docker compose -f infrastructure/docker/docker-compose.dev.yml up -d
pnpm --filter api prisma migrate dev
pnpm dev
```

- **API**: http://localhost:3001
- **Web**: http://localhost:5173
- **Prisma Studio**: `pnpm --filter api prisma studio`

## Documentation

> Full architecture docs are available as a browsable site — open `docs/index.html` locally or view on GitHub Pages.

- [Architecture Overview](docs/ARCHITECTURE.md)
- [Setup Guide](docs/SETUP_GUIDE.md)
- [Module Guidelines](docs/MODULE_GUIDELINES.md)
- [Development Workflow](docs/DEVELOPMENT_WORKFLOW.md)

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all apps in development mode |
| `pnpm build` | Build all packages and apps |
| `pnpm test` | Run all tests |
| `pnpm lint` | Lint all packages |
| `pnpm format` | Format all files |
| `pnpm type-check` | Type-check all packages |

## Tech Stack

- **Runtime**: Node.js 20+ / TypeScript 5.5+
- **Backend**: Fastify
- **Frontend**: React 18 + Vite
- **Database**: PostgreSQL 16 (via Prisma)
- **Cache**: Redis 7
- **Testing**: Vitest
- **Monorepo**: Turborepo + pnpm

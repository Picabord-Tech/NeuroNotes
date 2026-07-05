# NeuroNotes v2 — Setup Guide

> Complete instructions for setting up the development environment from scratch.

---

## Prerequisites

| Tool | Version | Installation |
|------|---------|-------------|
| **Node.js** | ≥ 20.x | [nodejs.org](https://nodejs.org/) or `nvm install 20` |
| **pnpm** | ≥ 9.x | `npm install -g pnpm` |
| **Docker** | ≥ 24.x | [docker.com](https://www.docker.com/) |
| **Docker Compose** | ≥ 2.x | Bundled with Docker Desktop |
| **Git** | ≥ 2.x | [git-scm.com](https://git-scm.com/) |

Optional:
- **PostgreSQL 16** locally (if not using Docker)
- **Redis 7** locally (if not using Docker)

---

## 1. Clone and Install

```bash
# Clone the repository
git clone <repository-url> neuronotes
cd neuronotes

# Install all dependencies across the workspace
pnpm install
```

pnpm will resolve the workspace dependencies automatically:
- `apps/api` depends on `packages/shared-types`, `packages/config`, `packages/prompts`
- `apps/web` depends on `packages/shared-types`

---

## 2. Environment Configuration

```bash
# Copy the root environment template
cp .env.example .env
```

### Required Variables

```env
# Database
DATABASE_URL="postgresql://neuronotes:neuronotes@localhost:5432/neuronotes?schema=public"

# Redis
REDIS_URL="redis://localhost:6379"

# Server
PORT=3001
NODE_ENV=development

# AI (optional in dev — demo mode works without)
DEMO_MODE=true
# LLM_API_KEY=your-api-key
# LLM_MODEL=llama-3.1-8b-instant
# LLM_BASE_URL=https://api.groq.com/openai/v1

# Frontend
VITE_API_URL=http://localhost:3001
```

> [!TIP]
> Set `DEMO_MODE=true` during initial development. The system will return deterministic mock responses for all AI features without needing API keys.

---

## 3. Start Infrastructure

### Using Docker (Recommended)

```bash
# Start PostgreSQL and Redis
docker compose -f infrastructure/docker/docker-compose.dev.yml up -d
```

This starts:
- **PostgreSQL 16** on port `5432` (user: `neuronotes`, password: `neuronotes`, db: `neuronotes`)
- **Redis 7** on port `6379`

### Verify Services

```bash
# Check containers are running
docker compose -f infrastructure/docker/docker-compose.dev.yml ps

# Test PostgreSQL connection
docker exec -it neuronotes-postgres psql -U neuronotes -d neuronotes -c "SELECT 1;"

# Test Redis connection
docker exec -it neuronotes-redis redis-cli ping
```

---

## 4. Database Setup

```bash
# Generate Prisma client
pnpm --filter api prisma generate

# Run migrations (creates tables)
pnpm --filter api prisma migrate dev

# Seed development data (optional)
pnpm --filter api prisma db seed
```

### Prisma Studio (GUI)

```bash
# Open Prisma Studio to browse data
pnpm --filter api prisma studio
```

---

## 5. Start Development

```bash
# Start all apps (API + Web)
pnpm dev
```

This runs:
- **API** at `http://localhost:3001` (Fastify with tsx --watch)
- **Web** at `http://localhost:5173` (Vite dev server)

### Start Individual Apps

```bash
pnpm --filter api dev    # API only
pnpm --filter web dev    # Web only
```

---

## 6. Verify Everything Works

```bash
# Health check
curl http://localhost:3001/health

# Run tests
pnpm test

# Type-check
pnpm type-check

# Lint
pnpm lint
```

---

## Troubleshooting

### Port Conflicts

If port 5432 or 6379 is already in use:

```bash
# Find what's using the port (Windows)
netstat -ano | findstr :5432

# Or change ports in .env and docker-compose.dev.yml
```

### Prisma Client Out of Sync

```bash
# Regenerate after schema changes
pnpm --filter api prisma generate
```

### Clean Install

```bash
# Nuclear option — clean everything
pnpm store prune
rm -rf node_modules apps/*/node_modules packages/*/node_modules
pnpm install
```

---

## IDE Setup

### VS Code Recommended Extensions

- `Prisma.prisma` — Prisma schema syntax highlighting
- `dbaeumer.vscode-eslint` — ESLint integration
- `esbenp.prettier-vscode` — Prettier formatting
- `bradlc.vscode-tailwindcss` — if Tailwind is adopted later

### VS Code Settings

```jsonc
// .vscode/settings.json (created in scaffold)
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "typescript.preferences.importModuleSpecifier": "non-relative"
}
```

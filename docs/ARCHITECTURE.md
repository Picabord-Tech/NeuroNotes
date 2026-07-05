# NeuroNotes v2 — Architecture Document

> **Status**: Foundation Blueprint
> **Date**: 2026-07-05
> **Scope**: Complete repository rewrite — Modular Monolith

---

## Table of Contents

1. [Architectural Vision](#1-architectural-vision)
2. [Repository Structure](#2-repository-structure)
3. [Folder Hierarchy](#3-folder-hierarchy)
4. [Module Layout](#4-module-layout)
5. [Shared Infrastructure](#5-shared-infrastructure)
6. [Packages](#6-packages)
7. [Required Dependencies](#7-required-dependencies)
8. [Development Tooling](#8-development-tooling)
9. [Database Setup](#9-database-setup)
10. [Event Architecture](#10-event-architecture)
11. [AI Layer](#11-ai-layer)
12. [Search Layer](#12-search-layer)
13. [Build Process](#13-build-process)
14. [Local Development Workflow](#14-local-development-workflow)
15. [Recommended Installation Order](#15-recommended-installation-order)
16. [Future Scalability Considerations](#16-future-scalability-considerations)

> Detailed guidance for each section is provided in companion documents:
> - `SETUP_GUIDE.md` — installation and environment setup
> - `MODULE_GUIDELINES.md` — module ownership and coding standards
> - `DEVELOPMENT_WORKFLOW.md` — daily development processes

---

## 1. Architectural Vision

### Why This Rewrite Exists

The original NeuroNotes codebase grew organically from a meeting summarizer into an AI collaboration platform. The result was:

- **God Objects**: `LLMService.js` (530 lines) handled summarization, chat, voice responses, analytics, and mock data. `AutomationService.js` (407 lines) mixed command detection, intent classification, scheduling, visualization routing, and webhook dispatch.
- **Flat Structure**: All controllers, services, models, and routes lived in shared top-level directories with no module boundaries.
- **Tight Coupling**: The Automation Orchestrator directly imported `LLMService`, `VisualizationTriggerService`, and `meetingRepository`. The Insight Generator was trapped inside `LLMService` methods.
- **No Type Safety**: The entire backend was plain JavaScript with Mongoose schemas as the only structural contracts.
- **MongoDB-Only**: All data — relational entities, time-series transcripts, analytics — was stored in MongoDB with no caching layer and no path to semantic search.

### What We Are Building

An **enterprise-ready AI collaboration platform** organized as a **Modular Monolith**:

- **One backend application** (`apps/api`) — a single deployable Node.js process.
- **One frontend application** (`apps/web`) — a React SPA.
- **Ten independent backend modules** — each owning its domain, schema, routes, and events.
- **PostgreSQL** as the relational source of truth.
- **Redis** for caching, sessions, and real-time pub/sub.
- **Vector Database** (future) as a semantic search index derived from SQL entities.
- **Object Storage** (future) for recordings and exports.

### Design Principles

| Principle | Meaning |
|-----------|---------|
| **Module Isolation** | Each module owns its data, exposes a public interface, and hides its internals. |
| **SQL is Truth** | PostgreSQL is the authoritative store. Every other store (Redis, Vector DB) is a derived cache or index. |
| **Event-Driven Communication** | Modules communicate through a typed event bus, not direct imports. |
| **Type Safety First** | TypeScript strict mode everywhere. Shared types in a dedicated package. |
| **Repository Pattern** | All database access goes through repositories. No raw SQL in services. |
| **Dependency Inversion** | Services depend on interfaces, not implementations. |
| **Zero Business Logic in Scaffold** | This repository is a structure-only foundation. |

---

## 2. Repository Structure

The repository uses a **pnpm workspace monorepo** managed by **Turborepo**.

```
neuronotes/
├── apps/
│   ├── api/                    # Backend (Fastify + TypeScript)
│   └── web/                    # Frontend (React + Vite)
├── packages/
│   ├── shared-types/           # TypeScript types shared across apps
│   ├── config/                 # Shared configuration schemas
│   ├── prompts/                # LLM prompt templates
│   ├── ui/                     # Shared UI component library (future)
│   └── sdk/                    # Public API SDK (future)
├── infrastructure/
│   ├── docker/                 # Docker Compose and Dockerfiles
│   ├── deployment/             # CI/CD and cloud deployment configs
│   └── scripts/                # Development and migration scripts
├── docs/                       # Architecture documentation
├── turbo.json
├── pnpm-workspace.yaml
├── package.json
├── .env.example
├── .gitignore
├── .prettierrc
├── .eslintrc.cjs
└── README.md
```

### Why Turborepo + pnpm?

| Tool | Justification |
|------|---------------|
| **pnpm** | Strict dependency resolution prevents phantom dependencies. Workspace protocol (`workspace:*`) ensures packages use local versions. Disk-efficient via content-addressable storage. |
| **Turborepo** | Declarative pipeline builds with caching. Knows that `apps/api` depends on `packages/shared-types`, so it builds in the correct order. Remote caching available for CI. |

### Why Fastify over Express?

| Factor | Express (current) | Fastify (recommended) |
|--------|-------------------|----------------------|
| **Performance** | Single-threaded, no built-in optimizations | 2–3× faster via schema-based serialization |
| **TypeScript** | Bolted-on types, no schema inference | First-class TypeScript with JSON Schema inference |
| **Validation** | Requires `express-validator` or `joi` | Built-in schema validation via Ajv |
| **Plugin System** | Middleware chain (order-dependent) | Encapsulated plugin system (composable, testable) |
| **Lifecycle Hooks** | Manual setup/teardown | Built-in `onReady`, `onClose` for DB connections |
| **Logging** | Requires `morgan` + `winston` | Built-in Pino (structured JSON, high perf) |

Fastify's plugin system maps naturally to modular monolith architecture: each module registers as a Fastify plugin with its own routes, hooks, and decorators.

---

## 3. Folder Hierarchy

### Backend (`apps/api/`)

```
apps/api/
├── src/
│   ├── modules/                        # Domain modules
│   │   ├── identity/                   # Auth, users, sessions
│   │   ├── workspace/                  # Teams, membership, settings
│   │   ├── meeting/                    # Meeting lifecycle, scheduling
│   │   ├── transcript/                 # Ingestion, time-windowing
│   │   ├── knowledge/                  # Summaries, actions, decisions
│   │   ├── ai/                         # LLM gateway, chat, voice AI
│   │   ├── search/                     # Full-text and semantic search
│   │   ├── automation/                 # Intent detection, approval
│   │   ├── analytics/                  # Engagement metrics
│   │   └── notification/               # Email, webhooks, alerts
│   │
│   ├── shared/                         # Cross-cutting infrastructure
│   │   ├── database/                   # Prisma client, connection mgmt
│   │   ├── redis/                      # Redis client, cache utilities
│   │   ├── logger/                     # Structured logging
│   │   ├── middleware/                 # Auth guards, rate limiting
│   │   ├── errors/                     # Custom error classes
│   │   ├── constants/                  # App-wide constants
│   │   ├── utils/                      # Pure utility functions
│   │   └── config/                     # Environment validation
│   │
│   ├── core/                           # Framework building blocks
│   │   ├── events/                     # Typed event bus
│   │   ├── di/                         # Dependency injection
│   │   ├── jobs/                       # Background job runner
│   │   ├── scheduler/                  # Cron / scheduled tasks
│   │   ├── embeddings/                 # Embedding generation pipeline
│   │   ├── llm/                        # LLM provider abstraction
│   │   ├── search/                     # Search engine abstraction
│   │   └── interfaces/                 # Shared contracts
│   │
│   ├── app.ts                          # Fastify app factory
│   └── server.ts                       # Bootstrap entry point
│
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

Each module directory follows an identical internal structure (see §4).

### Frontend (`apps/web/`)

```
apps/web/
├── src/
│   ├── components/                     # Reusable UI components
│   ├── views/                          # Page-level views
│   ├── context/                        # React context providers
│   ├── hooks/                          # Custom React hooks
│   ├── services/                       # API client functions
│   ├── types/                          # Frontend-specific types
│   ├── utils/                          # UI utility functions
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 4. Module Layout

### Module Ownership Matrix

| Module | Domain | Owns (Tables) | Listens To | Emits |
|--------|--------|---------------|------------|-------|
| **identity** | Users, auth, sessions | `users` | — | `user.created`, `user.updated` |
| **workspace** | Teams, membership | `workspaces`, `workspace_members` | `user.created` | `workspace.created`, `member.added` |
| **meeting** | Lifecycle, scheduling | `meetings` | `workspace.created` | `meeting.created`, `meeting.started`, `meeting.ended` |
| **transcript** | Ingestion, windowing | `transcript_segments`, `minute_windows` | `meeting.started`, `meeting.ended` | `transcript.segment.created`, `transcript.window.closed` |
| **knowledge** | Summaries, actions | `summaries`, `action_items`, `decisions` | `meeting.ended`, `transcript.window.closed` | `summary.generated`, `action_item.created` |
| **ai** | LLM gateway, chat | Chat history, LLM config | `transcript.segment.created` | `ai.response.generated` |
| **search** | Full-text + semantic | Search indexes | `summary.generated`, `transcript.window.closed` | `search.index.updated` |
| **automation** | Intents, approvals | `automation_logs` | `transcript.segment.created` | `automation.created`, `automation.approved` |
| **analytics** | Metrics, dashboards | `meeting_analytics` | `meeting.ended`, `transcript.window.closed` | `analytics.computed` |
| **notification** | Email, webhooks | `notifications` | `automation.approved`, `summary.generated` | `notification.sent` |

### Module File Conventions

Every module follows the same internal structure:

```
modules/<name>/
├── <name>.controller.ts       # HTTP handlers (thin — delegates to service)
├── <name>.service.ts           # Business logic
├── <name>.repository.ts        # Database access via Prisma
├── <name>.routes.ts            # Fastify route plugin
├── <name>.schema.ts            # Validation schemas (Zod)
├── <name>.types.ts             # Module-specific types
├── <name>.events.ts            # Event definitions and handlers
├── index.ts                    # Public API barrel export
└── README.md                   # Module documentation
```

### Module Communication Rules

1. **Modules MUST NOT import from another module's internal files.**
   Only the `index.ts` barrel export is public.

2. **Cross-module data access MUST use events or the target module's public interface.**

3. **Direct database access across module boundaries is FORBIDDEN.**
   Module A must never query module B's tables directly.

4. **Shared infrastructure in `shared/` is the ONLY exception** to the isolation rule.

---

## 5. Shared Infrastructure

| Directory | Responsibility |
|-----------|---------------|
| `shared/database/` | Prisma client singleton, connection health checks, transaction helpers |
| `shared/redis/` | Redis client singleton (`ioredis`), cache-aside helpers, pub/sub utilities |
| `shared/logger/` | Pino logger, request-scoped child loggers with correlation IDs |
| `shared/middleware/` | Auth guards (JWT), rate limiter (Redis-backed), request context propagation |
| `shared/errors/` | `AppError` base class, typed error subclasses, Fastify error handler |
| `shared/constants/` | Pagination defaults, status enums, feature flags |
| `shared/utils/` | Pure functions: date formatting, string normalization, ID generation |
| `shared/config/` | Zod-validated environment variables — app fails fast on misconfiguration |

---

## 6. Packages

| Package | Purpose | Runtime Code? |
|---------|---------|---------------|
| `shared-types` | TypeScript types shared between api and web (API shapes, domain entities, event payloads) | No — types only |
| `config` | Shared configuration schemas and validators | Yes |
| `prompts` | Versioned LLM prompt templates, composition utilities | Yes |
| `ui` | Shared React component library (future placeholder) | Future |
| `sdk` | Public API SDK, auto-generated from schema (future placeholder) | Future |

---

## 7. Required Dependencies

### Backend (`apps/api`)

| Category | Package | Purpose |
|----------|---------|---------|
| Framework | `fastify` | HTTP server |
| Plugins | `@fastify/cors`, `@fastify/helmet`, `@fastify/rate-limit`, `@fastify/sensible` | Security, CORS, rate limiting |
| Database | `@prisma/client` | PostgreSQL ORM |
| Cache | `ioredis` | Redis client |
| Validation | `zod` | Schema validation + type inference |
| Environment | `dotenv` | Env var loading |
| Build | `tsx` | TS execution in dev |
| Build | `tsup` | TS bundling for prod |

### Backend Dev Dependencies

| Package | Purpose |
|---------|---------|
| `typescript`, `@types/node` | Type checking |
| `vitest` | Testing |
| `prisma` | Schema management CLI |
| `eslint`, `@typescript-eslint/*` | Linting |
| `prettier` | Formatting |

### Frontend (`apps/web`)

| Package | Purpose |
|---------|---------|
| `react`, `react-dom` | UI framework |
| `react-router-dom` | Routing |
| `lucide-react` | Icons |
| `vite`, `@vitejs/plugin-react` | Build tool |
| `typescript`, `vitest` | Type checking, testing |

### What Is NOT Included (And Why)

| Omitted | Reason |
|---------|--------|
| `mongoose` | Replaced by Prisma + PostgreSQL |
| `firebase-admin` | No longer using Firebase/Firestore |
| `morgan` | Fastify has built-in Pino |
| `express` | Replaced by Fastify |
| `nodemon` | Using `tsx --watch` |
| `jest` | Replaced by Vitest (faster, ESM-native) |

---

## 8. Development Tooling

### TypeScript — Strict Mode

```jsonc
{
  "compilerOptions": {
    "strict": true,
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "isolatedModules": true,
    "declaration": true,
    "sourceMap": true
  }
}
```

### Linting & Formatting

- **ESLint** with `@typescript-eslint` — no `any`, consistent naming, import ordering.
- **Prettier** — single quotes, trailing commas, 2-space indent.
- **lint-staged + Husky** — pre-commit linting on staged files.

### Testing

- **Vitest** — fast, Vite-native. Tests in `tests/` directories (unit, integration, e2e).

### Git Hooks

```
pre-commit  → lint-staged (ESLint + Prettier)
```

---

## 9. Database Setup

### PostgreSQL as Source of Truth

All relational data lives in PostgreSQL via Prisma. Models are grouped by module ownership with comments in a single `schema.prisma` (Prisma's current constraint).

### Redis Architecture

| Purpose | Key Pattern | TTL |
|---------|-------------|-----|
| Cache | `cache:<module>:<entity>:<id>` | 5–60 min |
| Session | `session:<token>` | 24h |
| Real-time | `pubsub:<channel>` | N/A |
| Rate Limit | `ratelimit:<ip>:<route>` | 1 min |
| Job Queue | `queue:<job-type>` | Until processed |

### Migration Workflow

```bash
pnpm --filter api prisma migrate dev --name <name>   # Create migration
pnpm --filter api prisma migrate deploy               # Apply (production)
pnpm --filter api prisma db seed                       # Seed data
```

---

## 10. Event Architecture

### Why Events?

The original codebase suffered from severe coupling via direct imports:

```
# Old: Direct imports (tight coupling)
AutomationService → LLMService → VisualizationTriggerService → meetingRepository
```

The new architecture uses a typed in-process event bus:

```
# New: Event-driven (loose coupling)
transcript.module  ──emits──▶  "transcript.segment.created"
automation.module  ──listens──▶  "transcript.segment.created"
ai.module          ──listens──▶  "transcript.segment.created"
```

### Event Bus

An in-process typed `EventEmitter` — not an external broker (yet). When scaling to microservices, the `EventBus` interface swaps to Kafka/NATS without changing module code.

### Event Flow Example: Meeting End

```
meeting.ended
├──▶ knowledge.module     → generates summary
├──▶ analytics.module     → computes metrics
├──▶ transcript.module    → finalizes transcript
└──▶ notification.module  → queues email automation
```

---

## 11. AI Layer

### Architecture

Split across two concerns:

- **`core/llm/`** — Provider-agnostic abstraction (the "how").
- **`modules/ai/`** — Domain-specific AI features (the "what").

```
modules/ai  ──▶  core/llm  ──▶  External LLM API
                    │
              packages/prompts  (versioned templates)
```

### Provider Abstraction

```typescript
interface LLMProvider {
  complete(prompt: string, options?: CompletionOptions): Promise<string>;
  completeJSON<T>(prompt: string, schema: ZodSchema<T>): Promise<T>;
  stream(prompt: string): AsyncIterable<string>;
}
```

Swappable between Groq, OpenAI, Anthropic, or local models.

### Demo Mode

First-class concern — the DI container wires a `DemoLLMProvider` when `DEMO_MODE=true`, returning deterministic mock responses.

---

## 12. Search Layer

### Strategy

1. **Phase 1 (Now)**: PostgreSQL `tsvector` / `tsquery` for keyword search.
2. **Phase 2 (Future)**: Vector database for semantic search. Embeddings generated from SQL entities.

### Transcript Processing Pipeline (Future)

```
Live Buffer (Redis)  →  Minute Windows (PostgreSQL)  →  Semantic Chunks  →  Embeddings  →  Vector DB
```

Placeholder directories exist for this pipeline. No implementation included.

---

## 13. Build Process

### Development

```bash
pnpm dev                    # All apps
pnpm --filter api dev       # API only
pnpm --filter web dev       # Web only
```

Backend: `tsx --watch`. Frontend: Vite dev server.

### Production

```bash
pnpm build                  # All packages and apps
```

Backend: `tsup` bundles to optimized JS. Turborepo `^build` ensures correct build order.

### Docker

```bash
docker compose -f infrastructure/docker/docker-compose.dev.yml up     # Dev
docker compose -f infrastructure/docker/docker-compose.yml up          # Prod
```

---

## 14. Local Development Workflow

### Prerequisites

- Node.js ≥ 20.x, pnpm ≥ 9.x, Docker + Docker Compose

### First-Time Setup

```bash
git clone <repo> && cd neuronotes
pnpm install
cp .env.example .env
docker compose -f infrastructure/docker/docker-compose.dev.yml up -d
pnpm --filter api prisma migrate dev
pnpm dev
```

### Daily Commands

```bash
pnpm dev                              # Start everything
pnpm test                             # Run tests
pnpm lint && pnpm format              # Lint + format
pnpm type-check                       # Type-check
pnpm --filter api prisma generate     # Regenerate Prisma client
```

---

## 15. Recommended Installation Order

| Step | Target | Reason |
|------|--------|--------|
| 1 | Root workspace config | Foundation for all packages |
| 2 | `packages/shared-types` | Types before consumers |
| 3 | `packages/config` | Config schemas before app config |
| 4 | `packages/prompts` | Prompts before AI layer |
| 5 | `shared/config` | Env validation first |
| 6 | `shared/errors` | Error handling before all |
| 7 | `shared/logger` | Logging before database |
| 8 | `shared/database` | DB before repositories |
| 9 | `shared/redis` | Cache after database |
| 10 | `core/events` | Event bus before modules |
| 11 | `core/di` | DI container before modules |
| 12 | `core/interfaces` | Contracts before implementations |
| 13–22 | Modules: identity → workspace → meeting → transcript → knowledge → ai → search → automation → analytics → notification | Ordered by dependency |
| 23 | `core/llm`, `core/embeddings`, `core/search` | AI infrastructure |
| 24 | `core/jobs`, `core/scheduler` | Background processing |
| 25 | `apps/web` | Frontend after API |
| 26 | `infrastructure/docker` | Docker after both apps |
| 27 | GitHub Actions | CI/CD last |

---

## 16. Future Scalability Considerations

### Module Extraction

Any module can be extracted into an independent microservice because:
- Each already owns its routes, services, and repositories.
- The event bus interface can swap to Kafka/NATS.
- Prisma schema can be split per-service.

### Extraction Priority

| Module | Priority | Reason |
|--------|----------|--------|
| `transcript` | High | High write throughput |
| `ai` | High | GPU-bound, independent scaling |
| `notification` | Medium | Async worker queue |
| `search` | Medium | Vector DB isolation |

### Horizontal Scaling

- **Stateless API**: No in-memory state. All state in PostgreSQL/Redis.
- **Redis Pub/Sub**: Events distributed across instances.
- **Background Jobs**: Independently scalable.

---

## Appendix: Architectural Improvements Beyond Requirements

| Improvement | Justification |
|-------------|---------------|
| `core/di/` — DI Container | Original used `module.exports = new Service()` singletons, untestable. Lightweight DI allows test replacement. |
| `core/jobs/` + `core/scheduler/` | Original did AI processing synchronously in request handlers. Background jobs prevent timeouts and enable retries. |
| `packages/prompts/` | Original mixed prompts with API logic in `LLMService.js`. Prompts deserve independent versioning and testing. |
| `shared/config/` with Zod | Original `env.js` re-exported `process.env` without validation. Schema validation fails fast on misconfiguration. |
| Split of old "Intelligence Core" → `core/llm/` + `modules/ai/` | Original `LLMService` was a God Object mixing provider abstraction with domain logic. SRP demands separation. |
| Rename "Insight Generator" → `knowledge` | Better describes the module's role as transformer of raw transcripts into structured knowledge artifacts. |

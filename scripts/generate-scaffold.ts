/**
 * Scaffold Generator — Module Files
 *
 * Run with: node --experimental-strip-types scripts/generate-scaffold.ts
 * Or:       npx tsx scripts/generate-scaffold.ts
 *
 * Generates all placeholder files for the NeuroNotes v2 scaffold.
 */

import { mkdirSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const ROOT = join(import.meta.dirname, '..');
const API_SRC = join(ROOT, 'apps', 'api', 'src');

// ──────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────

function ensureDir(dir: string): void {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

function write(filePath: string, content: string): void {
  ensureDir(join(filePath, '..'));
  writeFileSync(filePath, content.trimStart(), 'utf-8');
  console.log(`  ✓ ${filePath.replace(ROOT, '')}`);
}

// ──────────────────────────────────────────────
// Module Descriptions
// ──────────────────────────────────────────────

const modules: Record<string, { purpose: string; entities: string; routes: string }> = {
  identity: {
    purpose: 'Authentication, user management, and session handling.',
    entities: 'Users, sessions, auth tokens',
    routes: '/api/identity',
  },
  workspace: {
    purpose: 'Team workspace management, membership, and settings.',
    entities: 'Workspaces, workspace members',
    routes: '/api/workspaces',
  },
  meeting: {
    purpose: 'Meeting lifecycle management — creation, scheduling, status transitions.',
    entities: 'Meetings (scheduled, live, completed)',
    routes: '/api/meetings',
  },
  transcript: {
    purpose: 'Real-time transcript ingestion, time-windowing, and speaker resolution.',
    entities: 'Transcript segments, minute windows',
    routes: '/api/transcript',
  },
  knowledge: {
    purpose: 'Post-meeting intelligence — summaries, action items, decisions, insights.',
    entities: 'Summaries, action items, decisions',
    routes: '/api/knowledge',
  },
  ai: {
    purpose: 'AI features — LLM chat, voice AI, contextual Q&A.',
    entities: 'Chat history, AI responses',
    routes: '/api/ai',
  },
  search: {
    purpose: 'Full-text and semantic search across meetings and transcripts.',
    entities: 'Search indexes, embeddings',
    routes: '/api/search',
  },
  automation: {
    purpose: 'Voice command detection, intent classification, and approval workflows.',
    entities: 'Automation logs (pending, approved, rejected)',
    routes: '/api/automation',
  },
  analytics: {
    purpose: 'Meeting analytics — speaker stats, engagement, sentiment, topics.',
    entities: 'Meeting analytics records',
    routes: '/api/analytics',
  },
  notification: {
    purpose: 'Email dispatch, webhook triggers, and in-app notifications.',
    entities: 'Notifications, email templates',
    routes: '/api/notifications',
  },
};

// ──────────────────────────────────────────────
// Generate Module Files
// ──────────────────────────────────────────────

console.log('\n📦 Generating module scaffolds...\n');

for (const [name, meta] of Object.entries(modules)) {
  const dir = join(API_SRC, 'modules', name);
  const pascal = name.charAt(0).toUpperCase() + name.slice(1);

  // README
  write(join(dir, 'README.md'), `
# ${pascal} Module

## Purpose
${meta.purpose}

## Domain Entities
${meta.entities}

## Owned Tables
<!-- Add Prisma model references here -->

## Public Interface
<!-- Exported from index.ts -->

## Events Emitted
- \`${name}.created\`
- \`${name}.updated\`

## Events Consumed
<!-- List events this module listens to -->

## API Routes
Base path: \`${meta.routes}\`

<!-- Document endpoints here -->
`);

  // Controller
  write(join(dir, `${name}.controller.ts`), `
/**
 * ${pascal} Controller
 *
 * HTTP request handlers for the ${name} module.
 * Delegates all business logic to ${pascal}Service.
 */

// import { ${pascal}Service } from './${name}.service.js';

export class ${pascal}Controller {
  // TODO: Implement request handlers
}
`);

  // Service
  write(join(dir, `${name}.service.ts`), `
/**
 * ${pascal} Service
 *
 * Core business logic for the ${name} module.
 * ${meta.purpose}
 */

// import { ${pascal}Repository } from './${name}.repository.js';
// import type { EventBus } from '@core/events/index.js';

export class ${pascal}Service {
  // TODO: Implement business logic
}
`);

  // Repository
  write(join(dir, `${name}.repository.ts`), `
/**
 * ${pascal} Repository
 *
 * Database access layer for the ${name} module.
 * Wraps Prisma queries for ${name}-owned tables.
 */

// import type { PrismaClient } from '@prisma/client';

export class ${pascal}Repository {
  // TODO: Implement database queries
}
`);

  // Routes
  write(join(dir, `${name}.routes.ts`), `
/**
 * ${pascal} Routes
 *
 * Fastify plugin that registers all HTTP routes for the ${name} module.
 * Base path: ${meta.routes}
 */

import type { FastifyInstance } from 'fastify';

export async function ${name}Routes(app: FastifyInstance): Promise<void> {
  // TODO: Register routes
  // Example:
  // app.get('/', async (request, reply) => {
  //   return { module: '${name}', status: 'placeholder' };
  // });
}
`);

  // Schema
  write(join(dir, `${name}.schema.ts`), `
/**
 * ${pascal} Schemas
 *
 * Zod validation schemas for the ${name} module.
 * Used for request validation and type inference.
 */

// import { z } from 'zod';

// Example:
// export const Create${pascal}Schema = z.object({
//   name: z.string().min(1),
// });
//
// export type Create${pascal}Input = z.infer<typeof Create${pascal}Schema>;
`);

  // Types
  write(join(dir, `${name}.types.ts`), `
/**
 * ${pascal} Types
 *
 * Module-specific TypeScript type definitions.
 */

// Example:
// export interface ${pascal}Entity {
//   id: string;
//   createdAt: Date;
//   updatedAt: Date;
// }
`);

  // Events
  write(join(dir, `${name}.events.ts`), `
/**
 * ${pascal} Events
 *
 * Event definitions and handlers for the ${name} module.
 */

// ─── Event Names ────────────────────────────────
export const ${name.toUpperCase()}_EVENTS = {
  CREATED: '${name}.created',
  UPDATED: '${name}.updated',
  DELETED: '${name}.deleted',
} as const;

// ─── Event Payloads ─────────────────────────────
// export interface ${pascal}CreatedPayload {
//   id: string;
// }

// ─── Event Handlers ─────────────────────────────
// export function register${pascal}EventHandlers(eventBus: EventBus): void {
//   // TODO: Register handlers for events this module listens to
// }
`);

  // Index (barrel export)
  write(join(dir, 'index.ts'), `
/**
 * ${pascal} Module — Public API
 *
 * Only exports listed here are available to other modules.
 */

export { ${name}Routes } from './${name}.routes.js';
export { ${pascal}Service } from './${name}.service.js';
export { ${name.toUpperCase()}_EVENTS } from './${name}.events.js';
export type {} from './${name}.types.js';
`);
}

// ──────────────────────────────────────────────
// Generate Shared Infrastructure Files
// ──────────────────────────────────────────────

console.log('\n🔧 Generating shared infrastructure...\n');

const shared: Record<string, { files: Record<string, string> }> = {
  database: {
    files: {
      'prisma.service.ts': `
/**
 * Prisma Service
 *
 * Manages the Prisma client singleton.
 * Provides connection health checks and graceful shutdown.
 */

// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

// export { prisma };
`,
      'index.ts': `
export {};
// export { prisma } from './prisma.service.js';
`,
      'README.md': `
# Database (Shared)

PostgreSQL connection management via Prisma.

- Singleton PrismaClient instance
- Connection health checks
- Graceful shutdown on app close
- Transaction helpers
`,
    },
  },
  redis: {
    files: {
      'redis.service.ts': `
/**
 * Redis Service
 *
 * Manages the Redis client singleton (ioredis).
 * Provides cache-aside helpers and pub/sub utilities.
 */

// import Redis from 'ioredis';

// const redis = new Redis(process.env.REDIS_URL);

// export { redis };
`,
      'index.ts': `
export {};
// export { redis } from './redis.service.js';
`,
      'README.md': `
# Redis (Shared)

Redis client management via ioredis.

- Cache-aside pattern helpers (\`getOrSet\`, \`invalidate\`)
- Pub/Sub utilities for real-time events
- Session storage
- Rate limit backing store
`,
    },
  },
  logger: {
    files: {
      'logger.service.ts': `
/**
 * Logger Service
 *
 * Structured logging via Pino (built into Fastify).
 * Provides request-scoped child loggers with correlation IDs.
 */

// Fastify includes Pino by default.
// This file provides utilities for creating child loggers
// and configuring log levels per environment.

export {};
`,
      'index.ts': `
export {};
`,
      'README.md': `
# Logger (Shared)

Structured JSON logging via Pino.

- Request-scoped child loggers
- Correlation ID propagation
- Environment-based log levels
`,
    },
  },
  middleware: {
    files: {
      'auth.middleware.ts': `
/**
 * Auth Middleware
 *
 * JWT validation and session checking.
 * Populates request context with authenticated user.
 */

// import type { FastifyRequest, FastifyReply } from 'fastify';

// export async function authGuard(request: FastifyRequest, reply: FastifyReply): Promise<void> {
//   // TODO: Implement JWT validation
// }

export {};
`,
      'rate-limit.middleware.ts': `
/**
 * Rate Limit Middleware
 *
 * Per-route and per-user rate limiting backed by Redis.
 */

export {};
`,
      'index.ts': `
export {};
// export { authGuard } from './auth.middleware.js';
`,
      'README.md': `
# Middleware (Shared)

Cross-cutting request middleware.

- Auth guards (JWT validation)
- Rate limiting (Redis-backed)
- Request context propagation (correlation IDs, user context)
`,
    },
  },
  errors: {
    files: {
      'app-error.ts': `
/**
 * Application Error Base Class
 *
 * All domain errors should extend this class.
 * Provides HTTP status code mapping and serialization.
 */

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode = 500, code = 'INTERNAL_ERROR') {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string, id?: string) {
    super(\`\${resource}\${id ? \` (\${id})\` : ''} not found\`, 404, 'NOT_FOUND');
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 400, 'VALIDATION_ERROR');
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(message, 403, 'FORBIDDEN');
  }
}
`,
      'error-handler.ts': `
/**
 * Global Error Handler
 *
 * Fastify error handler that converts AppError instances
 * to structured HTTP error responses.
 */

// import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
// import { AppError } from './app-error.js';

// export function errorHandler(
//   error: FastifyError,
//   request: FastifyRequest,
//   reply: FastifyReply,
// ): void {
//   // TODO: Implement error handling
// }

export {};
`,
      'index.ts': `
export { AppError, NotFoundError, ValidationError, UnauthorizedError, ForbiddenError } from './app-error.js';
// export { errorHandler } from './error-handler.js';
`,
      'README.md': `
# Errors (Shared)

Custom error classes and global error handler.

- \`AppError\` — base class with HTTP status and error code
- \`NotFoundError\`, \`ValidationError\`, \`UnauthorizedError\`, \`ForbiddenError\`
- Global Fastify error handler converts errors to HTTP responses
`,
    },
  },
  constants: {
    files: {
      'app.constants.ts': `
/**
 * Application Constants
 *
 * Application-wide constants and configuration values.
 */

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
} as const;

export const MEETING_STATUS = {
  SCHEDULED: 'scheduled',
  LIVE: 'live',
  COMPLETED: 'completed',
} as const;

export const AUTOMATION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  COMPLETED: 'completed',
  FAILED: 'failed',
} as const;
`,
      'index.ts': `
export { PAGINATION, MEETING_STATUS, AUTOMATION_STATUS } from './app.constants.js';
`,
      'README.md': `
# Constants (Shared)

Application-wide constants.

- Pagination defaults
- Status enums
- Feature flags
`,
    },
  },
  utils: {
    files: {
      'date.utils.ts': `
/**
 * Date Utilities
 *
 * Pure date formatting and manipulation functions.
 */

// export function formatISO(date: Date): string {
//   return date.toISOString();
// }

export {};
`,
      'string.utils.ts': `
/**
 * String Utilities
 *
 * Pure string manipulation functions.
 */

// export function normalize(input: string): string {
//   return input.trim().toLowerCase();
// }

export {};
`,
      'index.ts': `
export {};
`,
      'README.md': `
# Utils (Shared)

Pure utility functions with NO side effects and NO external dependencies.

- Date formatting and manipulation
- String normalization
- ID generation
`,
    },
  },
  config: {
    files: {
      'env.config.ts': `
/**
 * Environment Configuration
 *
 * Validates and types all environment variables at startup.
 * The app fails fast if required variables are missing or malformed.
 */

// import { z } from 'zod';

// const envSchema = z.object({
//   NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
//   PORT: z.coerce.number().default(3001),
//   DATABASE_URL: z.string().url(),
//   REDIS_URL: z.string().url(),
//   DEMO_MODE: z.coerce.boolean().default(true),
//   LLM_API_KEY: z.string().optional(),
//   LLM_MODEL: z.string().default('llama-3.1-8b-instant'),
//   LLM_BASE_URL: z.string().url().optional(),
// });

// export type Env = z.infer<typeof envSchema>;

// export const env = envSchema.parse(process.env);

export {};
`,
      'index.ts': `
export {};
// export { env, type Env } from './env.config.js';
`,
      'README.md': `
# Config (Shared)

Environment variable validation using Zod schemas.

- Validates all required variables at startup
- Provides typed access to configuration
- Fails fast with clear error messages on misconfiguration
`,
    },
  },
};

for (const [name, { files }] of Object.entries(shared)) {
  const dir = join(API_SRC, 'shared', name);
  for (const [filename, content] of Object.entries(files)) {
    write(join(dir, filename), content);
  }
}

// ──────────────────────────────────────────────
// Generate Core Files
// ──────────────────────────────────────────────

console.log('\n⚙️  Generating core infrastructure...\n');

const core: Record<string, { files: Record<string, string> }> = {
  events: {
    files: {
      'event-bus.ts': `
/**
 * Event Bus
 *
 * Typed in-process event emitter for inter-module communication.
 * Can be swapped to an external broker (Kafka, NATS) when scaling.
 */

import { EventEmitter } from 'events';
// import type { EventMap } from './event.types.js';

class TypedEventBus extends EventEmitter {
  // TODO: Add typed emit/on methods using EventMap
}

export const eventBus = new TypedEventBus();
`,
      'event.types.ts': `
/**
 * Event Type Definitions
 *
 * Central registry of all event names and their payload types.
 */

export interface EventMap {
  // ─── Identity ───────────────────────────────
  'user.created': { userId: string };
  'user.updated': { userId: string };

  // ─── Workspace ──────────────────────────────
  'workspace.created': { workspaceId: string };
  'member.added': { workspaceId: string; userId: string };

  // ─── Meeting ────────────────────────────────
  'meeting.created': { meetingId: string; workspaceId: string };
  'meeting.started': { meetingId: string };
  'meeting.ended': { meetingId: string; duration: number };

  // ─── Transcript ─────────────────────────────
  'transcript.segment.created': { meetingId: string; segmentId: string; text: string; speaker: string };
  'transcript.window.closed': { meetingId: string; windowId: string };

  // ─── Knowledge ──────────────────────────────
  'summary.generated': { meetingId: string; summaryId: string };
  'action_item.created': { meetingId: string; actionItemId: string };

  // ─── Automation ─────────────────────────────
  'automation.created': { meetingId: string; automationId: string; intent: string };
  'automation.approved': { meetingId: string; automationId: string };

  // ─── Analytics ──────────────────────────────
  'analytics.computed': { meetingId: string };

  // ─── Notification ───────────────────────────
  'notification.sent': { notificationId: string; channel: string };

  // ─── Search ─────────────────────────────────
  'search.index.updated': { entityType: string; entityId: string };

  // ─── AI ─────────────────────────────────────
  'ai.response.generated': { meetingId: string; responseType: string };
}
`,
      'index.ts': `
export { eventBus } from './event-bus.js';
export type { EventMap } from './event.types.js';
`,
      'README.md': `
# Events (Core)

Typed in-process event bus for inter-module communication.

- Strongly typed event names and payloads via \`EventMap\`
- In-process \`EventEmitter\` for the monolith phase
- Interface-based — swappable to Kafka/NATS for microservices
`,
    },
  },
  di: {
    files: {
      'container.ts': `
/**
 * Dependency Injection Container
 *
 * Lightweight DI container for wiring services at startup.
 * Enables test-time replacement of implementations.
 */

// export class Container {
//   private registry = new Map<symbol, unknown>();
//
//   register<T>(token: symbol, instance: T): void {
//     this.registry.set(token, instance);
//   }
//
//   resolve<T>(token: symbol): T {
//     const instance = this.registry.get(token);
//     if (!instance) throw new Error(\`No registration for \${token.toString()}\`);
//     return instance as T;
//   }
// }

export {};
`,
      'tokens.ts': `
/**
 * DI Tokens
 *
 * Symbols used as keys in the dependency injection container.
 */

// export const TOKENS = {
//   PrismaClient: Symbol('PrismaClient'),
//   RedisClient: Symbol('RedisClient'),
//   EventBus: Symbol('EventBus'),
//   LLMProvider: Symbol('LLMProvider'),
// } as const;

export {};
`,
      'index.ts': `
export {};
`,
      'README.md': `
# Dependency Injection (Core)

Lightweight DI container for service wiring.

- Token-based registration
- Startup-time wiring in app.ts
- Test-time replacement of implementations
`,
    },
  },
  jobs: {
    files: {
      'job-runner.ts': `
/**
 * Job Runner
 *
 * Background job processing for long-running operations.
 * Examples: summary generation, embedding creation, email dispatch.
 */

// export class JobRunner {
//   async enqueue(jobType: string, payload: unknown): Promise<string> {
//     // TODO: Implement job queuing (Redis-backed)
//     return 'job-id';
//   }
// }

export {};
`,
      'job.types.ts': `
/**
 * Job Type Definitions
 */

// export interface Job {
//   id: string;
//   type: string;
//   payload: unknown;
//   status: 'pending' | 'running' | 'completed' | 'failed';
//   createdAt: Date;
// }

export {};
`,
      'index.ts': `
export {};
`,
      'README.md': `
# Jobs (Core)

Background job runner for long-running operations.

- Redis-backed job queue
- Retry logic with exponential backoff
- Job status tracking
- Used for: summary generation, embedding creation, email dispatch
`,
    },
  },
  scheduler: {
    files: {
      'scheduler.service.ts': `
/**
 * Scheduler Service
 *
 * Cron-based scheduled task execution.
 */

// export class SchedulerService {
//   schedule(name: string, cron: string, handler: () => Promise<void>): void {
//     // TODO: Implement cron scheduling
//   }
// }

export {};
`,
      'index.ts': `
export {};
`,
      'README.md': `
# Scheduler (Core)

Cron-based scheduled task execution.

- Scheduled analytics computation
- Periodic cache warming
- Stale data cleanup
`,
    },
  },
  embeddings: {
    files: {
      'embedding.service.ts': `
/**
 * Embedding Service
 *
 * Generates vector embeddings from text content.
 * Used to index SQL entities in the vector database.
 *
 * Pipeline:
 *   SQL Entity → Text Extraction → Embedding Model → Vector DB
 */

// export class EmbeddingService {
//   async generateEmbedding(text: string): Promise<number[]> {
//     // TODO: Implement embedding generation
//     return [];
//   }
// }

export {};
`,
      'embedding.types.ts': `
/**
 * Embedding Type Definitions
 */

// export interface Embedding {
//   id: string;
//   entityType: string;
//   entityId: string;
//   vector: number[];
//   createdAt: Date;
// }

export {};
`,
      'index.ts': `
export {};
`,
      'README.md': `
# Embeddings (Core)

Vector embedding generation pipeline.

Future transcript pipeline:
\`\`\`
Live Buffer (Redis)
  → Minute Windows (PostgreSQL)
  → Semantic Chunk Builder
  → Embedding Generation
  → Vector Database Index
\`\`\`

Embeddings are ALWAYS derived from SQL entities.
The vector database is an INDEX, not a source of truth.
`,
    },
  },
  llm: {
    files: {
      'llm.provider.ts': `
/**
 * LLM Provider Interface
 *
 * Provider-agnostic abstraction for LLM communication.
 * Implementations: GroqProvider, OpenAIProvider, DemoProvider, etc.
 */

// import { z, type ZodSchema } from 'zod';

export interface CompletionOptions {
  temperature?: number;
  maxTokens?: number;
  jsonMode?: boolean;
}

export interface LLMProvider {
  /**
   * Generate a text completion.
   */
  complete(prompt: string, options?: CompletionOptions): Promise<string>;

  /**
   * Generate a typed JSON completion, validated against a Zod schema.
   */
  // completeJSON<T>(prompt: string, schema: ZodSchema<T>, options?: CompletionOptions): Promise<T>;

  /**
   * Stream a completion token-by-token.
   */
  // stream(prompt: string, options?: CompletionOptions): AsyncIterable<string>;
}
`,
      'llm.types.ts': `
/**
 * LLM Type Definitions
 */

export interface LLMConfig {
  apiKey: string;
  baseUrl: string;
  model: string;
  demoMode: boolean;
}

// export interface LLMResponse {
//   content: string;
//   model: string;
//   usage: { promptTokens: number; completionTokens: number };
// }

export {};
`,
      'index.ts': `
export type { LLMProvider, CompletionOptions } from './llm.provider.js';
export type { LLMConfig } from './llm.types.js';
`,
      'README.md': `
# LLM (Core)

Provider-agnostic LLM abstraction.

- \`LLMProvider\` interface for text and JSON completions
- Swappable implementations (Groq, OpenAI, Anthropic, local)
- \`DemoLLMProvider\` for deterministic mock responses
- Used by \`modules/ai/\` for domain-specific AI features

This layer does NOT contain prompts or business logic.
Prompts live in \`packages/prompts/\`.
`,
    },
  },
  search: {
    files: {
      'search.engine.ts': `
/**
 * Search Engine Interface
 *
 * Abstraction over search backends.
 * Phase 1: PostgreSQL full-text search (tsvector/tsquery)
 * Phase 2: Vector database semantic search
 */

export interface SearchQuery {
  query: string;
  filters?: Record<string, unknown>;
  limit?: number;
  offset?: number;
}

export interface SearchResult {
  entityType: string;
  entityId: string;
  score: number;
  highlight?: string;
}

export interface SearchEngine {
  search(query: SearchQuery): Promise<SearchResult[]>;
  index(entityType: string, entityId: string, content: string): Promise<void>;
  remove(entityType: string, entityId: string): Promise<void>;
}
`,
      'search.types.ts': `
/**
 * Search Type Definitions
 */

export {};
`,
      'index.ts': `
export type { SearchEngine, SearchQuery, SearchResult } from './search.engine.js';
`,
      'README.md': `
# Search (Core)

Search engine abstraction.

- Phase 1: PostgreSQL \`tsvector\` / \`tsquery\` full-text search
- Phase 2: Vector database semantic search

The search index is DERIVED from SQL entities.
It is never the source of truth.
`,
    },
  },
  interfaces: {
    files: {
      'repository.interface.ts': `
/**
 * Base Repository Interface
 *
 * Common CRUD operations that all repositories should implement.
 */

export interface BaseRepository<T, CreateInput, UpdateInput> {
  findById(id: string): Promise<T | null>;
  findMany(filters?: Record<string, unknown>): Promise<T[]>;
  create(data: CreateInput): Promise<T>;
  update(id: string, data: UpdateInput): Promise<T>;
  delete(id: string): Promise<void>;
}
`,
      'service.interface.ts': `
/**
 * Base Service Interface
 *
 * Marker interface for services.
 * Can be extended with lifecycle hooks if needed.
 */

export interface BaseService {
  // Lifecycle hooks (optional)
  // onModuleInit?(): Promise<void>;
  // onModuleDestroy?(): Promise<void>;
}
`,
      'index.ts': `
export type { BaseRepository } from './repository.interface.js';
export type { BaseService } from './service.interface.js';
`,
      'README.md': `
# Interfaces (Core)

Shared contracts and abstract base classes.

- \`BaseRepository\` — common CRUD interface
- \`BaseService\` — service lifecycle hooks
`,
    },
  },
};

for (const [name, { files }] of Object.entries(core)) {
  const dir = join(API_SRC, 'core', name);
  for (const [filename, content] of Object.entries(files)) {
    write(join(dir, filename), content);
  }
}

// ──────────────────────────────────────────────
// Prisma Schema
// ──────────────────────────────────────────────

console.log('\n🗃️  Generating Prisma schema...\n');

write(join(ROOT, 'apps', 'api', 'prisma', 'schema.prisma'), `
// NeuroNotes v2 — Prisma Schema
//
// This is the single source of truth for the database schema.
// Models are grouped by module ownership.

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================
// Module: identity
// ============================================

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  workspaceMembers WorkspaceMember[]

  @@map("users")
}

// ============================================
// Module: workspace
// ============================================

model Workspace {
  id        String   @id @default(cuid())
  name      String
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  members  WorkspaceMember[]
  meetings Meeting[]

  @@map("workspaces")
}

model WorkspaceMember {
  id          String   @id @default(cuid())
  workspaceId String   @map("workspace_id")
  userId      String   @map("user_id")
  role        String   @default("member")
  joinedAt    DateTime @default(now()) @map("joined_at")

  workspace Workspace @relation(fields: [workspaceId], references: [id])
  user      User      @relation(fields: [userId], references: [id])

  @@unique([workspaceId, userId])
  @@map("workspace_members")
}

// ============================================
// Module: meeting
// ============================================

enum MeetingStatus {
  SCHEDULED
  LIVE
  COMPLETED
}

model Meeting {
  id           String        @id @default(cuid())
  title        String        @default("Untitled Meeting")
  status       MeetingStatus @default(SCHEDULED)
  workspaceId  String?       @map("workspace_id")
  meetingLink  String?       @map("meeting_link")
  startTime    DateTime?     @map("start_time")
  endTime      DateTime?     @map("end_time")
  participants String[]
  createdAt    DateTime      @default(now()) @map("created_at")
  updatedAt    DateTime      @updatedAt @map("updated_at")

  workspace       Workspace?       @relation(fields: [workspaceId], references: [id])
  transcriptSegments TranscriptSegment[]
  minuteWindows   MinuteWindow[]
  summaries       Summary[]
  actionItems     ActionItem[]
  decisions       Decision[]
  automationLogs  AutomationLog[]
  meetingAnalytics MeetingAnalytics?

  @@map("meetings")
}

// ============================================
// Module: transcript
// ============================================

model TranscriptSegment {
  id        String   @id @default(cuid())
  meetingId String   @map("meeting_id")
  speaker   String
  text      String
  timestamp DateTime
  createdAt DateTime @default(now()) @map("created_at")

  meeting Meeting @relation(fields: [meetingId], references: [id])

  @@index([meetingId, timestamp])
  @@map("transcript_segments")
}

model MinuteWindow {
  id        String   @id @default(cuid())
  meetingId String   @map("meeting_id")
  startTime DateTime @map("start_time")
  endTime   DateTime @map("end_time")
  transcript String  @default("")
  processed Boolean  @default(false)
  createdAt DateTime @default(now()) @map("created_at")

  meeting Meeting @relation(fields: [meetingId], references: [id])

  @@index([meetingId, startTime])
  @@map("minute_windows")
}

// ============================================
// Module: knowledge
// ============================================

model Summary {
  id          String   @id @default(cuid())
  meetingId   String   @map("meeting_id")
  keyPoints   String[]  @map("key_points")
  opportunities String[]
  risks       String[]
  questions   String[]
  createdAt   DateTime @default(now()) @map("created_at")

  meeting Meeting @relation(fields: [meetingId], references: [id])

  @@map("summaries")
}

model ActionItem {
  id        String   @id @default(cuid())
  meetingId String   @map("meeting_id")
  content   String
  assignee  String   @default("Unassigned")
  status    String   @default("pending")
  dueDate   DateTime? @map("due_date")
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  meeting Meeting @relation(fields: [meetingId], references: [id])

  @@map("action_items")
}

model Decision {
  id         String   @id @default(cuid())
  meetingId  String   @map("meeting_id")
  content    String
  confidence Float    @default(0.5)
  createdAt  DateTime @default(now()) @map("created_at")

  meeting Meeting @relation(fields: [meetingId], references: [id])

  @@map("decisions")
}

// ============================================
// Module: automation
// ============================================

enum AutomationIntent {
  SCHEDULE_MEETING
  CREATE_VISUALIZATION
  SEND_EMAIL
  EMAIL_SUMMARY
  OTHER
}

enum AutomationStatus {
  PENDING
  APPROVED
  REJECTED
  COMPLETED
  FAILED
}

model AutomationLog {
  id              String           @id @default(cuid())
  meetingId       String           @map("meeting_id")
  triggerText     String           @map("trigger_text")
  intent          AutomationIntent
  parameters      Json             @default("{}")
  editedParameters Json?           @map("edited_parameters")
  status          AutomationStatus @default(PENDING)
  confidenceScore Float            @default(0.5) @map("confidence_score")
  externalId      String?          @map("external_id")
  error           String?
  approvedAt      DateTime?        @map("approved_at")
  createdAt       DateTime         @default(now()) @map("created_at")
  updatedAt       DateTime         @updatedAt @map("updated_at")

  meeting Meeting @relation(fields: [meetingId], references: [id])

  @@map("automation_logs")
}

// ============================================
// Module: analytics
// ============================================

model MeetingAnalytics {
  id                String   @id @default(cuid())
  meetingId         String   @unique @map("meeting_id")
  speakerStats      Json?    @map("speaker_stats")
  topicBreakdown    Json?    @map("topic_breakdown")
  sentimentScore    Float?   @map("sentiment_score")
  sentimentLabel    String?  @map("sentiment_label")
  meetingEfficiency Float?   @map("meeting_efficiency")
  engagementTimeline Json?   @map("engagement_timeline")
  keyHighlights     String[] @map("key_highlights")
  createdAt         DateTime @default(now()) @map("created_at")

  meeting Meeting @relation(fields: [meetingId], references: [id])

  @@map("meeting_analytics")
}

// ============================================
// Module: notification
// ============================================

model Notification {
  id        String   @id @default(cuid())
  channel   String
  recipient String
  subject   String?
  body      String
  status    String   @default("pending")
  sentAt    DateTime? @map("sent_at")
  createdAt DateTime @default(now()) @map("created_at")

  @@map("notifications")
}
`);

write(join(ROOT, 'apps', 'api', 'prisma', 'seed.ts'), `
/**
 * Database Seed
 *
 * Populates the database with development data.
 * Run with: pnpm --filter api prisma db seed
 */

// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Seeding database...');

  // TODO: Add seed data for development
  // Example:
  // await prisma.user.create({ data: { email: 'dev@neuronotes.ai', name: 'Developer' } });
  // await prisma.workspace.create({ data: { name: 'Demo Workspace' } });

  console.log('✅ Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
`);

// Create empty migrations directory
ensureDir(join(ROOT, 'apps', 'api', 'prisma', 'migrations'));
write(join(ROOT, 'apps', 'api', 'prisma', 'migrations', '.gitkeep'), '');

// Create test directories
ensureDir(join(ROOT, 'apps', 'api', 'tests', 'unit'));
ensureDir(join(ROOT, 'apps', 'api', 'tests', 'integration'));
ensureDir(join(ROOT, 'apps', 'api', 'tests', 'e2e'));
write(join(ROOT, 'apps', 'api', 'tests', 'unit', '.gitkeep'), '');
write(join(ROOT, 'apps', 'api', 'tests', 'integration', '.gitkeep'), '');
write(join(ROOT, 'apps', 'api', 'tests', 'e2e', '.gitkeep'), '');

// ──────────────────────────────────────────────
// Generate Packages
// ──────────────────────────────────────────────

console.log('\n📦 Generating packages...\n');

const packages: Record<string, { desc: string; main: string; pkg: object }> = {
  'shared-types': {
    desc: 'TypeScript type definitions shared between API and Web.',
    main: `
/**
 * Shared Types — Public API
 *
 * Type definitions shared across apps/api and apps/web.
 * This package contains NO runtime code — only type exports.
 */

// ─── API Response Types ─────────────────────────
export interface ApiResponse<T> {
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export interface ApiError {
  code: string;
  message: string;
  details?: unknown;
}

// ─── Domain Entity Types ────────────────────────
// These should mirror the Prisma models but without ORM specifics.

export interface MeetingDTO {
  id: string;
  title: string;
  status: 'SCHEDULED' | 'LIVE' | 'COMPLETED';
  workspaceId?: string;
  startTime?: string;
  endTime?: string;
  participants: string[];
  createdAt: string;
  updatedAt: string;
}

export interface WorkspaceDTO {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface TranscriptSegmentDTO {
  id: string;
  meetingId: string;
  speaker: string;
  text: string;
  timestamp: string;
}

export interface ActionItemDTO {
  id: string;
  meetingId: string;
  content: string;
  assignee: string;
  status: string;
  dueDate?: string;
}

export interface AutomationLogDTO {
  id: string;
  meetingId: string;
  intent: string;
  status: string;
  confidenceScore: number;
  parameters: Record<string, unknown>;
}

// ─── Event Payload Types ────────────────────────
// Re-exported for consumers that need event typing.
// Actual event map lives in apps/api/src/core/events/
`,
    pkg: {
      name: '@neuronotes/shared-types',
      version: '0.0.0',
      private: true,
      type: 'module',
      main: './src/index.ts',
      types: './src/index.ts',
      scripts: {
        build: 'tsup src/index.ts --format esm --dts',
        'type-check': 'tsc --noEmit',
        clean: 'rm -rf dist',
      },
      devDependencies: {
        tsup: '^8.3.0',
        typescript: '^5.5.0',
      },
    },
  },
  config: {
    desc: 'Shared configuration schemas and validation utilities.',
    main: `
/**
 * Shared Config — Public API
 *
 * Configuration schemas usable by both frontend and backend.
 */

// import { z } from 'zod';

// export const paginationSchema = z.object({
//   page: z.coerce.number().min(1).default(1),
//   limit: z.coerce.number().min(1).max(100).default(20),
// });

// export type PaginationInput = z.infer<typeof paginationSchema>;

export {};
`,
    pkg: {
      name: '@neuronotes/config',
      version: '0.0.0',
      private: true,
      type: 'module',
      main: './src/index.ts',
      types: './src/index.ts',
      scripts: {
        build: 'tsup src/index.ts --format esm --dts',
        'type-check': 'tsc --noEmit',
        clean: 'rm -rf dist',
      },
      dependencies: {
        zod: '^3.23.0',
      },
      devDependencies: {
        tsup: '^8.3.0',
        typescript: '^5.5.0',
      },
    },
  },
  prompts: {
    desc: 'Versioned LLM prompt templates and composition utilities.',
    main: `
/**
 * Prompt Templates — Public API
 *
 * Versioned, testable prompt templates for LLM interactions.
 * Prompts are separated from business logic so they can be
 * reviewed, A/B tested, and versioned independently.
 */

export interface PromptTemplate {
  version: string;
  system: string;
  template: (...args: string[]) => string;
}

// ─── Summarization ──────────────────────────────

export const MEETING_SUMMARY_V1: PromptTemplate = {
  version: '1.0.0',
  system: 'You are an AI analyst producing structured meeting summaries.',
  template: (transcript: string) =>
    \`Analyze the following meeting transcript and produce a structured summary.\\n\\nTranscript:\\n\${transcript}\`,
};

// ─── Chat ───────────────────────────────────────

export const MEETING_CHAT_V1: PromptTemplate = {
  version: '1.0.0',
  system: 'You are a helpful assistant analyzing a meeting transcript. Answer based on the provided context.',
  template: (context: string, query: string) =>
    \`Meeting Context:\\n\${context}\\n\\nUser Question:\\n\${query}\`,
};

// ─── Voice ──────────────────────────────────────

export const VOICE_RESPONSE_V1: PromptTemplate = {
  version: '1.0.0',
  system: 'You are a concise voice assistant. Keep responses short and conversational. Avoid markdown.',
  template: (context: string, query: string) =>
    \`Meeting Context:\\n\${context}\\n\\nUser Query:\\n\${query}\`,
};

// ─── Command Refinement ─────────────────────────

export const COMMAND_REFINE_V1: PromptTemplate = {
  version: '1.0.0',
  system: 'You are a scheduling assistant. Extract meeting details from voice commands.',
  template: (command: string) =>
    \`Extract meeting details from: "\${command}"\\nCurrent Time: \${new Date().toISOString()}\`,
};
`,
    pkg: {
      name: '@neuronotes/prompts',
      version: '0.0.0',
      private: true,
      type: 'module',
      main: './src/index.ts',
      types: './src/index.ts',
      scripts: {
        build: 'tsup src/index.ts --format esm --dts',
        test: 'vitest run',
        'type-check': 'tsc --noEmit',
        clean: 'rm -rf dist',
      },
      devDependencies: {
        tsup: '^8.3.0',
        typescript: '^5.5.0',
        vitest: '^2.1.0',
      },
    },
  },
  ui: {
    desc: 'Shared React UI component library (future).',
    main: `
/**
 * Shared UI Components — Public API
 *
 * This package will contain shared React components
 * and design tokens. Currently a placeholder.
 */

export {};
`,
    pkg: {
      name: '@neuronotes/ui',
      version: '0.0.0',
      private: true,
      type: 'module',
      main: './src/index.ts',
      types: './src/index.ts',
      scripts: {
        build: 'tsup src/index.ts --format esm --dts',
        'type-check': 'tsc --noEmit',
        clean: 'rm -rf dist',
      },
      devDependencies: {
        tsup: '^8.3.0',
        typescript: '^5.5.0',
      },
    },
  },
  sdk: {
    desc: 'Public API SDK for third-party integrations (future).',
    main: `
/**
 * NeuroNotes SDK — Public API
 *
 * Auto-generated SDK for third-party API consumption.
 * Currently a placeholder.
 */

export {};
`,
    pkg: {
      name: '@neuronotes/sdk',
      version: '0.0.0',
      private: true,
      type: 'module',
      main: './src/index.ts',
      types: './src/index.ts',
      scripts: {
        build: 'tsup src/index.ts --format esm --dts',
        'type-check': 'tsc --noEmit',
        clean: 'rm -rf dist',
      },
      devDependencies: {
        tsup: '^8.3.0',
        typescript: '^5.5.0',
      },
    },
  },
};

for (const [name, { desc, main, pkg }] of Object.entries(packages)) {
  const dir = join(ROOT, 'packages', name);
  write(join(dir, 'package.json'), JSON.stringify(pkg, null, 2));
  write(join(dir, 'src', 'index.ts'), main);
  write(join(dir, 'tsconfig.json'), JSON.stringify({
    extends: '../../tsconfig.json',
    compilerOptions: { outDir: './dist', rootDir: './src' },
    include: ['src/**/*.ts'],
    exclude: ['node_modules', 'dist'],
  }, null, 2));
  write(join(dir, 'README.md'), `# ${name}\n\n${desc}\n`);
}

// ──────────────────────────────────────────────
// Generate Frontend Placeholder
// ──────────────────────────────────────────────

console.log('\n🖥️  Generating frontend placeholder...\n');

const webDir = join(ROOT, 'apps', 'web');

write(join(webDir, 'package.json'), JSON.stringify({
  name: '@neuronotes/web',
  version: '0.0.0',
  private: true,
  type: 'module',
  scripts: {
    dev: 'vite',
    build: 'tsc -b && vite build',
    preview: 'vite preview',
    test: 'vitest run',
    'test:watch': 'vitest',
    lint: 'eslint src/',
    'lint:fix': 'eslint src/ --fix',
    'type-check': 'tsc --noEmit',
    clean: 'rm -rf dist',
  },
  dependencies: {
    react: '^18.3.0',
    'react-dom': '^18.3.0',
    'react-router-dom': '^6.28.0',
    'lucide-react': '^0.460.0',
    '@neuronotes/shared-types': 'workspace:*',
  },
  devDependencies: {
    '@types/react': '^18.3.0',
    '@types/react-dom': '^18.3.0',
    '@vitejs/plugin-react': '^4.3.0',
    typescript: '^5.5.0',
    vite: '^6.0.0',
    vitest: '^2.1.0',
  },
}, null, 2));

write(join(webDir, 'tsconfig.json'), JSON.stringify({
  extends: '../../tsconfig.json',
  compilerOptions: {
    outDir: './dist',
    jsx: 'react-jsx',
    baseUrl: '.',
    paths: { '@/*': ['./src/*'] },
  },
  include: ['src/**/*.ts', 'src/**/*.tsx'],
  exclude: ['node_modules', 'dist'],
}, null, 2));

write(join(webDir, 'vite.config.ts'), `
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
});
`);

write(join(webDir, 'index.html'), `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="NeuroNotes — AI Collaboration Platform" />
    <title>NeuroNotes</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`);

write(join(webDir, 'src', 'main.tsx'), `
import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App.js';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
`);

write(join(webDir, 'src', 'App.tsx'), `
/**
 * NeuroNotes — Application Root
 *
 * Placeholder application component.
 */

export function App(): React.JSX.Element {
  return (
    <div>
      <h1>NeuroNotes v2</h1>
      <p>Scaffold loaded successfully.</p>
    </div>
  );
}
`);

write(join(webDir, 'src', 'index.css'), `
/* NeuroNotes v2 — Base Styles */

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  line-height: 1.5;
  color-scheme: dark;
}

body {
  min-height: 100vh;
  background: #0a0a0a;
  color: #e5e5e5;
}
`);

// Frontend placeholder directories
for (const subdir of ['components', 'views', 'context', 'hooks', 'services', 'types', 'utils']) {
  const d = join(webDir, 'src', subdir);
  ensureDir(d);
  write(join(d, '.gitkeep'), '');
}

write(join(webDir, 'public', '.gitkeep'), '');

write(join(webDir, 'README.md'), `
# Web Application

The React frontend for NeuroNotes v2.

## Development

\`\`\`bash
pnpm dev       # Start Vite dev server at http://localhost:5173
pnpm build     # Production build
pnpm test      # Run tests
\`\`\`

## Structure

\`\`\`
src/
├── components/   # Reusable UI components
├── views/        # Page-level views
├── context/      # React context providers
├── hooks/        # Custom React hooks
├── services/     # API client functions
├── types/        # Frontend-specific types
├── utils/        # UI utility functions
├── App.tsx       # Application root
├── main.tsx      # Entry point
└── index.css     # Base styles
\`\`\`
`);

// ──────────────────────────────────────────────
// Generate Infrastructure
// ──────────────────────────────────────────────

console.log('\n🐳 Generating infrastructure...\n');

const infraDir = join(ROOT, 'infrastructure');

// Docker
write(join(infraDir, 'docker', 'docker-compose.dev.yml'), `
# NeuroNotes v2 — Development Infrastructure
# Start with: docker compose -f infrastructure/docker/docker-compose.dev.yml up -d

services:
  postgres:
    image: postgres:16-alpine
    container_name: neuronotes-postgres
    restart: unless-stopped
    ports:
      - "5432:5432"
    environment:
      POSTGRES_USER: neuronotes
      POSTGRES_PASSWORD: neuronotes
      POSTGRES_DB: neuronotes
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U neuronotes"]
      interval: 5s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    container_name: neuronotes-redis
    restart: unless-stopped
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 5s
      retries: 5

volumes:
  postgres_data:
  redis_data:
`);

write(join(infraDir, 'docker', 'docker-compose.yml'), `
# NeuroNotes v2 — Production Docker Compose
# This is a placeholder for the full production stack.

services:
  api:
    build:
      context: ../../
      dockerfile: infrastructure/docker/Dockerfile.api
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=production
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy

  postgres:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: neuronotes
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD}
      POSTGRES_DB: neuronotes
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U neuronotes"]
      interval: 5s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    restart: unless-stopped
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 5s
      retries: 5

volumes:
  postgres_data:
  redis_data:
`);

write(join(infraDir, 'docker', 'Dockerfile.api'), `
# NeuroNotes API — Production Dockerfile
# Multi-stage build for optimized image size

FROM node:20-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate

FROM base AS builder
WORKDIR /app
COPY pnpm-workspace.yaml pnpm-lock.yaml package.json turbo.json ./
COPY apps/api/package.json apps/api/
COPY packages/ packages/
RUN pnpm install --frozen-lockfile
COPY apps/api/ apps/api/
RUN pnpm --filter api build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
# TODO: Copy production artifacts
# COPY --from=builder /app/apps/api/dist ./dist
# COPY --from=builder /app/apps/api/prisma ./prisma
# CMD ["node", "dist/server.js"]
CMD ["echo", "Production build not yet configured"]
`);

write(join(infraDir, 'docker', 'README.md'), `
# Docker Infrastructure

## Development

\`\`\`bash
# Start PostgreSQL and Redis
docker compose -f docker-compose.dev.yml up -d

# View logs
docker compose -f docker-compose.dev.yml logs -f

# Stop
docker compose -f docker-compose.dev.yml down

# Reset (wipe data)
docker compose -f docker-compose.dev.yml down -v
\`\`\`

## Production

\`\`\`bash
docker compose up --build
\`\`\`
`);

// Deployment
write(join(infraDir, 'deployment', 'README.md'), `
# Deployment

Placeholder for CI/CD and cloud deployment configurations.

## Planned

- GitHub Actions workflows
- Docker registry publishing
- Cloud deployment scripts (AWS/GCP/Fly.io)
- Environment-specific configurations
`);

ensureDir(join(infraDir, 'deployment'));

// Scripts
write(join(infraDir, 'scripts', 'README.md'), `
# Scripts

Development and operational scripts.

## Planned

- Database migration scripts
- Seed data generation
- Health check scripts
- Backup/restore utilities
`);

// ──────────────────────────────────────────────
// VS Code settings
// ──────────────────────────────────────────────

console.log('\n⚙️  Generating IDE configuration...\n');

write(join(ROOT, '.vscode', 'settings.json'), JSON.stringify({
  'editor.defaultFormatter': 'esbenp.prettier-vscode',
  'editor.formatOnSave': true,
  'editor.codeActionsOnSave': {
    'source.fixAll.eslint': 'explicit',
  },
  'typescript.preferences.importModuleSpecifier': 'non-relative',
  'typescript.tsdk': 'node_modules/typescript/lib',
  'files.associations': {
    '*.css': 'css',
  },
  'search.exclude': {
    '**/node_modules': true,
    '**/dist': true,
    '**/.turbo': true,
  },
}, null, 2));

write(join(ROOT, '.vscode', 'extensions.json'), JSON.stringify({
  recommendations: [
    'Prisma.prisma',
    'dbaeumer.vscode-eslint',
    'esbenp.prettier-vscode',
  ],
}, null, 2));

// ──────────────────────────────────────────────
// GitHub Actions placeholder
// ──────────────────────────────────────────────

console.log('\n🔄 Generating GitHub Actions placeholders...\n');

write(join(ROOT, '.github', 'workflows', 'ci.yml'), `
# NeuroNotes v2 — CI Pipeline
# Runs on every pull request: lint, type-check, test

name: CI

on:
  pull_request:
    branches: [main, develop]

jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 9
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm type-check
      - run: pnpm test
`);

console.log('\n✅ Scaffold generation complete!\n');

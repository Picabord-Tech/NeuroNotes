/**
 * NeuroNotes API — Application Factory
 *
 * Builds and configures the Fastify application instance.
 * Registers plugins, middleware, and module routes.
 *
 * This is the composition root of the modular monolith.
 */

import Fastify, { type FastifyInstance } from 'fastify';

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
    },
  });

  // ─── Global Plugins ───────────────────────────────────────
  // TODO: Register @fastify/cors
  // TODO: Register @fastify/helmet
  // TODO: Register @fastify/rate-limit
  // TODO: Register @fastify/sensible

  // ─── Shared Infrastructure ────────────────────────────────
  // TODO: Initialize database connection (shared/database)
  // TODO: Initialize Redis connection (shared/redis)
  // TODO: Register global error handler (shared/errors)
  // TODO: Register global middleware (shared/middleware)

  // ─── Core Services ────────────────────────────────────────
  // TODO: Initialize event bus (core/events)
  // TODO: Initialize DI container (core/di)
  // TODO: Initialize job runner (core/jobs)

  // ─── Module Routes ────────────────────────────────────────
  // TODO: Register identity module routes
  // TODO: Register workspace module routes
  // TODO: Register meeting module routes
  // TODO: Register transcript module routes
  // TODO: Register knowledge module routes
  // TODO: Register ai module routes
  // TODO: Register search module routes
  // TODO: Register automation module routes
  // TODO: Register analytics module routes
  // TODO: Register notification module routes

  // ─── Health Check ─────────────────────────────────────────
  app.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  return app;
}

/**
 * NeuroNotes API — Bootstrap Entry Point
 *
 * Initializes the Fastify application, connects to infrastructure
 * services, and starts listening for requests.
 */

import { buildApp } from './app.js';

async function main(): Promise<void> {
  const app = await buildApp();

  const port = parseInt(process.env.PORT ?? '3001', 10);
  const host = process.env.HOST ?? '0.0.0.0';

  try {
    await app.listen({ port, host });
    app.log.info(`NeuroNotes API running at http://${host}:${port}`);
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

main();

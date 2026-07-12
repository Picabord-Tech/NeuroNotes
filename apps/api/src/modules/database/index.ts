/**
 * Database Module — Public API
 *
 * Provides the PrismaClient instance and connection management
 * to all other modules in the application.
 */

export { prisma, connectDatabase, disconnectDatabase } from './database.service.js';
export type { DatabaseService } from './database.types.js';

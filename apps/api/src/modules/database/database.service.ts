/**
 * Database Service
 *
 * Manages the PrismaClient singleton and database connection lifecycle.
 * All modules import the `prisma` instance from here.
 */

import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

export async function connectDatabase(): Promise<void> {
  await prisma.$connect();
}

export async function disconnectDatabase(): Promise<void> {
  await prisma.$disconnect();
}

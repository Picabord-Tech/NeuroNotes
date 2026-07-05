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

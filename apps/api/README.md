# API Application

The Fastify-based backend for NeuroNotes v2.

## Structure

```
src/
├── modules/        # Domain modules (identity, meeting, transcript, etc.)
├── shared/         # Cross-cutting infrastructure
├── core/           # Framework building blocks
├── app.ts          # Application factory
└── server.ts       # Bootstrap entry point
```

## Development

```bash
pnpm dev          # Start with hot-reload
pnpm build        # Production build
pnpm test         # Run tests
pnpm type-check   # Type-check
```

## Database

```bash
pnpm prisma migrate dev --name <name>   # Create migration
pnpm prisma generate                     # Regenerate client
pnpm prisma studio                       # GUI browser
```

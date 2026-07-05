# NeuroNotes v2 — Development Workflow

> Day-to-day development processes, conventions, and practices.

---

## Branch Strategy

```
main              ← production-ready (protected)
  └── develop     ← integration branch
       ├── feat/identity-module
       ├── feat/meeting-module
       ├── fix/prisma-migration
       └── chore/eslint-config
```

### Branch Naming

| Type | Pattern | Example |
|------|---------|---------|
| Feature | `feat/<module>-<description>` | `feat/meeting-lifecycle` |
| Bug Fix | `fix/<module>-<description>` | `fix/transcript-speaker-resolution` |
| Chore | `chore/<description>` | `chore/update-dependencies` |
| Docs | `docs/<description>` | `docs/module-readme-updates` |

---

## Commit Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

feat(meeting): add create meeting endpoint
fix(transcript): handle empty segment arrays
chore(deps): update prisma to v6
docs(architecture): update event flow diagram
test(knowledge): add summary generation tests
refactor(ai): extract provider interface
```

### Types

| Type | When |
|------|------|
| `feat` | New feature or capability |
| `fix` | Bug fix |
| `refactor` | Code change that neither fixes nor adds |
| `test` | Adding or updating tests |
| `docs` | Documentation changes |
| `chore` | Build, CI, dependency updates |
| `perf` | Performance improvement |

### Scope

Use the module name as scope when the change is within a module.

---

## Development Commands

### Starting Development

```bash
# Start all services (API + Web + Docker infra)
pnpm dev

# Start individual apps
pnpm --filter api dev       # Backend at http://localhost:3001
pnpm --filter web dev       # Frontend at http://localhost:5173
```

### Testing

```bash
# Run all tests
pnpm test

# Run tests for a specific package
pnpm --filter api test
pnpm --filter web test

# Watch mode
pnpm --filter api test -- --watch

# Coverage
pnpm --filter api test -- --coverage
```

### Code Quality

```bash
# Lint all packages
pnpm lint

# Fix lint issues
pnpm lint:fix

# Format code
pnpm format

# Type-check all packages
pnpm type-check
```

### Database

```bash
# Create a new migration
pnpm --filter api prisma migrate dev --name <descriptive-name>

# Apply migrations (production)
pnpm --filter api prisma migrate deploy

# Reset database (destructive!)
pnpm --filter api prisma migrate reset

# Open Prisma Studio
pnpm --filter api prisma studio

# Regenerate Prisma client
pnpm --filter api prisma generate
```

### Building

```bash
# Build all packages and apps
pnpm build

# Build specific package
pnpm --filter api build
pnpm --filter shared-types build
```

---

## Adding a New Module

### Checklist

- [ ] Create directory `src/modules/<name>/`
- [ ] Create all standard files:
  - `<name>.controller.ts`
  - `<name>.service.ts`
  - `<name>.repository.ts`
  - `<name>.routes.ts`
  - `<name>.schema.ts`
  - `<name>.types.ts`
  - `<name>.events.ts`
  - `index.ts`
  - `README.md`
- [ ] Add Prisma models to `schema.prisma`
- [ ] Register routes in `app.ts`
- [ ] Register event handlers
- [ ] Update `ARCHITECTURE.md` ownership matrix
- [ ] Write unit tests
- [ ] Update API documentation

---

## Adding a Database Migration

1. Modify `prisma/schema.prisma`.
2. Run `pnpm --filter api prisma migrate dev --name <name>`.
3. Verify the generated SQL in `prisma/migrations/`.
4. Commit both the schema change and the migration.

### Migration Naming

```
add-users-table
add-meeting-status-column
rename-workspace-members
create-automation-logs-index
```

---

## Pull Request Process

1. Branch from `develop`.
2. Implement changes following module guidelines.
3. Ensure all checks pass: `pnpm lint && pnpm type-check && pnpm test`.
4. Open PR against `develop`.
5. PR title follows conventional commit format.
6. At least one review required before merge.

---

## Environment Management

### Environment Files

```
.env.example          # Template (committed)
.env                  # Local overrides (gitignored)
```

### Adding a New Environment Variable

1. Add it to `.env.example` with a descriptive comment.
2. Add it to the Zod schema in `shared/config/env.config.ts`.
3. Use the validated config object — never access `process.env` directly.

---

## Docker Workflow

### Development

```bash
# Start infrastructure (PostgreSQL + Redis)
docker compose -f infrastructure/docker/docker-compose.dev.yml up -d

# View logs
docker compose -f infrastructure/docker/docker-compose.dev.yml logs -f

# Stop
docker compose -f infrastructure/docker/docker-compose.dev.yml down

# Reset volumes (wipe data)
docker compose -f infrastructure/docker/docker-compose.dev.yml down -v
```

### Full Stack (Production-like)

```bash
docker compose -f infrastructure/docker/docker-compose.yml up --build
```

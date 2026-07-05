# NeuroNotes v2 — Module Guidelines

> Standards for creating, maintaining, and evolving modules within the modular monolith.

---

## Module Ownership Principle

Every module is a **self-contained vertical slice** of the domain. A module owns:

1. **Its database tables** — no other module may query them directly.
2. **Its business logic** — encapsulated in its service layer.
3. **Its HTTP routes** — registered as a Fastify plugin.
4. **Its events** — both the events it emits and the handlers for events it listens to.
5. **Its documentation** — a `README.md` describing purpose, API surface, and events.

---

## File Naming Convention

All files within a module follow the pattern `<module-name>.<concern>.ts`:

```
modules/meeting/
├── meeting.controller.ts       # HTTP request handlers
├── meeting.service.ts          # Core business logic
├── meeting.repository.ts       # Database queries (Prisma)
├── meeting.routes.ts           # Fastify route definitions
├── meeting.schema.ts           # Zod validation schemas
├── meeting.types.ts            # Module-specific TypeScript types
├── meeting.events.ts           # Event constants + handlers
├── index.ts                    # Public barrel export
└── README.md                   # Module documentation
```

---

## Layer Responsibilities

### Controller (`*.controller.ts`)

- **Purpose**: Translate HTTP into service calls. Extract params, validate, call service, return response.
- **Rules**:
  - MUST be thin — no business logic.
  - MUST NOT import other modules.
  - MUST NOT access the database directly.

### Service (`*.service.ts`)

- **Purpose**: All business logic lives here.
- **Rules**:
  - MAY call its own repository.
  - MAY emit events via the event bus.
  - MAY call another module's public interface (from `index.ts`).
  - MUST NOT import another module's internal files.
  - MUST NOT access another module's database tables.

### Repository (`*.repository.ts`)

- **Purpose**: Database access. Wraps Prisma queries.
- **Rules**:
  - MUST only query tables owned by this module.
  - MUST NOT contain business logic.
  - MUST return plain objects or domain types (not Prisma types at the boundary).

### Routes (`*.routes.ts`)

- **Purpose**: Fastify plugin that registers HTTP routes.
- **Rules**:
  - MUST define route schemas for validation.
  - MUST delegate to the controller.
  - Each module's routes are prefixed: `/api/<module-name>/`.

### Schema (`*.schema.ts`)

- **Purpose**: Zod schemas for request/response validation.
- **Rules**:
  - Export both the schema and the inferred TypeScript type.
  - Schemas are used by routes for validation and by services for runtime checks.

### Events (`*.events.ts`)

- **Purpose**: Define event names (constants) and event handler functions.
- **Rules**:
  - Event names follow the pattern: `<module>.<entity>.<action>`.
  - Event payloads are defined in the module's types file.
  - Handlers are registered during module initialization.

### Index (`index.ts`)

- **Purpose**: Public API barrel export.
- **Rules**:
  - ONLY exports what other modules are allowed to use.
  - Typically exports: the Fastify plugin (routes), public service methods, type definitions.
  - MUST NOT re-export internal implementation details.

---

## Cross-Module Communication

### Option 1: Events (Preferred)

```typescript
// meeting.service.ts — emitter
async endMeeting(meetingId: string) {
  await this.repository.updateStatus(meetingId, 'COMPLETED');
  this.eventBus.emit('meeting.ended', { meetingId, duration: 3600 });
}

// knowledge.events.ts — listener
eventBus.on('meeting.ended', async ({ meetingId }) => {
  await knowledgeService.generateSummary(meetingId);
});
```

### Option 2: Public Interface (When Synchronous Data Is Needed)

```typescript
// notification.service.ts — consumer
import { workspaceService } from '@/modules/workspace';

async sendMeetingSummary(meetingId: string, workspaceId: string) {
  const members = await workspaceService.getMembers(workspaceId);
  // ...
}
```

### Anti-Patterns (FORBIDDEN)

```typescript
// ❌ Importing internal files
import { WorkspaceRepository } from '../workspace/workspace.repository';

// ❌ Direct database access across boundaries
const workspaces = await prisma.workspace.findMany(); // from notification module

// ❌ Circular event dependencies
// Module A emits → Module B handles → emits → Module A handles → emits...
```

---

## Adding a New Module

1. Create the directory: `src/modules/<name>/`
2. Create all standard files (controller, service, repository, routes, schema, types, events, index, README).
3. Register the module's routes in `app.ts`.
4. Register event handlers in the module's initialization.
5. Add Prisma models (if the module owns data) to `schema.prisma` under a module comment block.
6. Add the module to the ownership matrix in `ARCHITECTURE.md`.

---

## Module Documentation Template

Every module `README.md` should follow this structure:

```markdown
# <Module Name>

## Purpose
One-sentence description of what this module does.

## Domain Concepts
- **Entity A**: What it represents.
- **Entity B**: What it represents.

## Owned Tables
- `table_name` — description.

## Public Interface
- `functionName(params)` — what it does.

## Events Emitted
- `module.entity.action` — when and why.

## Events Consumed
- `other.module.event` — what this module does in response.

## API Routes
- `GET /api/module/` — description.
- `POST /api/module/` — description.
```

---

## Coding Standards

### Naming

| Element | Convention | Example |
|---------|-----------|---------|
| Files | `kebab-case` with module prefix | `meeting.service.ts` |
| Classes | `PascalCase` | `MeetingService` |
| Interfaces | `PascalCase` (no `I` prefix) | `MeetingRepository` |
| Functions | `camelCase` | `getMeetingById` |
| Constants | `UPPER_SNAKE_CASE` | `MAX_TRANSCRIPT_LENGTH` |
| Event names | `dot.separated.lowercase` | `meeting.ended` |
| Database tables | `snake_case` | `action_items` |
| Env variables | `UPPER_SNAKE_CASE` | `DATABASE_URL` |

### Imports

- Use path aliases (`@/modules/...`, `@/shared/...`, `@/core/...`).
- Group imports: external → shared → core → modules → relative.
- Never use relative paths to reach into another module.

### Error Handling

- Throw typed errors from `shared/errors/`.
- Services throw business errors; controllers don't catch them.
- The global Fastify error handler converts errors to HTTP responses.

# Search (Core)

Search engine abstraction.

- Phase 1: PostgreSQL `tsvector` / `tsquery` full-text search
- Phase 2: Vector database semantic search

The search index is DERIVED from SQL entities.
It is never the source of truth.

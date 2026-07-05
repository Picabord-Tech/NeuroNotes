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

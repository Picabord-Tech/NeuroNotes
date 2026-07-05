/**
 * Search Events
 *
 * Event definitions and handlers for the search module.
 */

// ─── Event Names ────────────────────────────────
export const SEARCH_EVENTS = {
  CREATED: 'search.created',
  UPDATED: 'search.updated',
  DELETED: 'search.deleted',
} as const;

// ─── Event Payloads ─────────────────────────────
// export interface SearchCreatedPayload {
//   id: string;
// }

// ─── Event Handlers ─────────────────────────────
// export function registerSearchEventHandlers(eventBus: EventBus): void {
//   // TODO: Register handlers for events this module listens to
// }

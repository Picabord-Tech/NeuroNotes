/**
 * Knowledge Events
 *
 * Event definitions and handlers for the knowledge module.
 */

// ─── Event Names ────────────────────────────────
export const KNOWLEDGE_EVENTS = {
  CREATED: 'knowledge.created',
  UPDATED: 'knowledge.updated',
  DELETED: 'knowledge.deleted',
} as const;

// ─── Event Payloads ─────────────────────────────
// export interface KnowledgeCreatedPayload {
//   id: string;
// }

// ─── Event Handlers ─────────────────────────────
// export function registerKnowledgeEventHandlers(eventBus: EventBus): void {
//   // TODO: Register handlers for events this module listens to
// }

/**
 * Ai Events
 *
 * Event definitions and handlers for the ai module.
 */

// ─── Event Names ────────────────────────────────
export const AI_EVENTS = {
  CREATED: 'ai.created',
  UPDATED: 'ai.updated',
  DELETED: 'ai.deleted',
} as const;

// ─── Event Payloads ─────────────────────────────
// export interface AiCreatedPayload {
//   id: string;
// }

// ─── Event Handlers ─────────────────────────────
// export function registerAiEventHandlers(eventBus: EventBus): void {
//   // TODO: Register handlers for events this module listens to
// }

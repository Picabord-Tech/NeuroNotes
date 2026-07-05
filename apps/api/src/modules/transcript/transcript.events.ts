/**
 * Transcript Events
 *
 * Event definitions and handlers for the transcript module.
 */

// ─── Event Names ────────────────────────────────
export const TRANSCRIPT_EVENTS = {
  CREATED: 'transcript.created',
  UPDATED: 'transcript.updated',
  DELETED: 'transcript.deleted',
} as const;

// ─── Event Payloads ─────────────────────────────
// export interface TranscriptCreatedPayload {
//   id: string;
// }

// ─── Event Handlers ─────────────────────────────
// export function registerTranscriptEventHandlers(eventBus: EventBus): void {
//   // TODO: Register handlers for events this module listens to
// }

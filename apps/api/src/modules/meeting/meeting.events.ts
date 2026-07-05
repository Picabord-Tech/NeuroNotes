/**
 * Meeting Events
 *
 * Event definitions and handlers for the meeting module.
 */

// ─── Event Names ────────────────────────────────
export const MEETING_EVENTS = {
  CREATED: 'meeting.created',
  UPDATED: 'meeting.updated',
  DELETED: 'meeting.deleted',
} as const;

// ─── Event Payloads ─────────────────────────────
// export interface MeetingCreatedPayload {
//   id: string;
// }

// ─── Event Handlers ─────────────────────────────
// export function registerMeetingEventHandlers(eventBus: EventBus): void {
//   // TODO: Register handlers for events this module listens to
// }

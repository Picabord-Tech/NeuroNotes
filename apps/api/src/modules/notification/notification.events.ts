/**
 * Notification Events
 *
 * Event definitions and handlers for the notification module.
 */

// ─── Event Names ────────────────────────────────
export const NOTIFICATION_EVENTS = {
  CREATED: 'notification.created',
  UPDATED: 'notification.updated',
  DELETED: 'notification.deleted',
} as const;

// ─── Event Payloads ─────────────────────────────
// export interface NotificationCreatedPayload {
//   id: string;
// }

// ─── Event Handlers ─────────────────────────────
// export function registerNotificationEventHandlers(eventBus: EventBus): void {
//   // TODO: Register handlers for events this module listens to
// }

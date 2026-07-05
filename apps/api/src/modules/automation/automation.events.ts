/**
 * Automation Events
 *
 * Event definitions and handlers for the automation module.
 */

// ─── Event Names ────────────────────────────────
export const AUTOMATION_EVENTS = {
  CREATED: 'automation.created',
  UPDATED: 'automation.updated',
  DELETED: 'automation.deleted',
} as const;

// ─── Event Payloads ─────────────────────────────
// export interface AutomationCreatedPayload {
//   id: string;
// }

// ─── Event Handlers ─────────────────────────────
// export function registerAutomationEventHandlers(eventBus: EventBus): void {
//   // TODO: Register handlers for events this module listens to
// }

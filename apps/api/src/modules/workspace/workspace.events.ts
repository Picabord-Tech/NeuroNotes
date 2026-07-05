/**
 * Workspace Events
 *
 * Event definitions and handlers for the workspace module.
 */

// ─── Event Names ────────────────────────────────
export const WORKSPACE_EVENTS = {
  CREATED: 'workspace.created',
  UPDATED: 'workspace.updated',
  DELETED: 'workspace.deleted',
} as const;

// ─── Event Payloads ─────────────────────────────
// export interface WorkspaceCreatedPayload {
//   id: string;
// }

// ─── Event Handlers ─────────────────────────────
// export function registerWorkspaceEventHandlers(eventBus: EventBus): void {
//   // TODO: Register handlers for events this module listens to
// }

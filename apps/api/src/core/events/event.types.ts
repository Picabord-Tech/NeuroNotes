/**
 * Event Type Definitions
 *
 * Central registry of all event names and their payload types.
 */

export interface EventMap {
  // ─── Identity ───────────────────────────────
  'user.created': { userId: string };
  'user.updated': { userId: string };

  // ─── Workspace ──────────────────────────────
  'workspace.created': { workspaceId: string };
  'member.added': { workspaceId: string; userId: string };

  // ─── Meeting ────────────────────────────────
  'meeting.created': { meetingId: string; workspaceId: string };
  'meeting.started': { meetingId: string };
  'meeting.ended': { meetingId: string; duration: number };

  // ─── Transcript ─────────────────────────────
  'transcript.segment.created': { meetingId: string; segmentId: string; text: string; speaker: string };
  'transcript.window.closed': { meetingId: string; windowId: string };

  // ─── Knowledge ──────────────────────────────
  'summary.generated': { meetingId: string; summaryId: string };
  'action_item.created': { meetingId: string; actionItemId: string };

  // ─── Automation ─────────────────────────────
  'automation.created': { meetingId: string; automationId: string; intent: string };
  'automation.approved': { meetingId: string; automationId: string };

  // ─── Analytics ──────────────────────────────
  'analytics.computed': { meetingId: string };

  // ─── Notification ───────────────────────────
  'notification.sent': { notificationId: string; channel: string };

  // ─── Search ─────────────────────────────────
  'search.index.updated': { entityType: string; entityId: string };

  // ─── AI ─────────────────────────────────────
  'ai.response.generated': { meetingId: string; responseType: string };
}

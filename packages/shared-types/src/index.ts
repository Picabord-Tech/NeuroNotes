/**
 * Shared Types — Public API
 *
 * Type definitions shared across apps/api and apps/web.
 * This package contains NO runtime code — only type exports.
 */

// ─── API Response Types ─────────────────────────
export interface ApiResponse<T> {
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export interface ApiError {
  code: string;
  message: string;
  details?: unknown;
}

// ─── Domain Entity Types ────────────────────────
// These should mirror the Prisma models but without ORM specifics.

export interface MeetingDTO {
  id: string;
  title: string;
  status: 'SCHEDULED' | 'LIVE' | 'COMPLETED';
  workspaceId?: string;
  startTime?: string;
  endTime?: string;
  participants: string[];
  createdAt: string;
  updatedAt: string;
}

export interface WorkspaceDTO {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface TranscriptSegmentDTO {
  id: string;
  meetingId: string;
  speaker: string;
  text: string;
  timestamp: string;
}

export interface ActionItemDTO {
  id: string;
  meetingId: string;
  content: string;
  assignee: string;
  status: string;
  dueDate?: string;
}

export interface AutomationLogDTO {
  id: string;
  meetingId: string;
  intent: string;
  status: string;
  confidenceScore: number;
  parameters: Record<string, unknown>;
}

// ─── Event Payload Types ────────────────────────
// Re-exported for consumers that need event typing.
// Actual event map lives in apps/api/src/core/events/

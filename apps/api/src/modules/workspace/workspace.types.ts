/**
 * Workspace Types
 *
 * Module-specific TypeScript type definitions.
 */

import type { WorkspaceSettingsInput } from './workspace.schema.js';

export interface WorkspaceSettings extends WorkspaceSettingsInput {}

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  ownerId: string;
  settings: WorkspaceSettings;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkspaceMember {
  id: string;
  workspaceId: string;
  userId: string;
  role: 'owner' | 'admin' | 'member';
  status: 'active' | 'suspended' | 'left';
  invitedBy: string | null;
  joinedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkspaceInvitation {
  id: string;
  workspaceId: string;
  email: string;
  role: 'owner' | 'admin' | 'member';
  invitedBy: string | null;
  token: string;
  status: 'pending' | 'accepted' | 'expired' | 'revoked';
  expiresAt: Date;
  acceptedAt: Date | null;
  createdAt: Date;
}

/**
 * Workspace Schemas
 *
 * Zod validation schemas for the workspace module.
 * Used for request validation and type inference.
 */

import { z } from 'zod';

export const WorkspaceSettingsSchema = z.object({
  defaultLanguage: z.string().default('en'),
  aiProvider: z.string().default('default'),
  features: z.object({
    voiceCommands: z.boolean().default(true),
    autoSummary: z.boolean().default(true),
  }).default({}),
});

export const WorkspaceRoleEnum = z.enum(['owner', 'admin', 'member']);
export const MembershipStatusEnum = z.enum(['active', 'suspended', 'left']);
export const InvitationStatusEnum = z.enum(['pending', 'accepted', 'expired', 'revoked']);

export const CreateWorkspaceSchema = z.object({
  name: z.string().min(1).max(255),
  settings: WorkspaceSettingsSchema.optional(),
});

export const AddWorkspaceMemberSchema = z.object({
  userId: z.string().uuid(),
  role: WorkspaceRoleEnum.default('member'),
});

export const CreateInvitationSchema = z.object({
  email: z.string().email(),
  role: WorkspaceRoleEnum.default('member'),
});

export type WorkspaceSettingsInput = z.infer<typeof WorkspaceSettingsSchema>;
export type CreateWorkspaceInput = z.infer<typeof CreateWorkspaceSchema>;
export type AddWorkspaceMemberInput = z.infer<typeof AddWorkspaceMemberSchema>;
export type CreateInvitationInput = z.infer<typeof CreateInvitationSchema>;

/**
 * Identity Schemas
 *
 * Zod validation schemas for the identity module.
 * Used for request validation and type inference.
 */

import { z } from 'zod';

export const UserPreferencesSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']).default('system'),
  timezone: z.string().default('UTC'),
  notifications: z.object({
    email: z.boolean().default(true),
    inApp: z.boolean().default(true),
  }).default({}),
});

export const CreateUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(255),
  password: z.string().min(8).optional(),
  avatarUrl: z.string().url().optional(),
  authProvider: z.enum(['local', 'google', 'microsoft', 'saml']).default('local'),
  authProviderId: z.string().optional(),
});

export const UpdateUserSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  avatarUrl: z.string().url().optional(),
  preferences: UserPreferencesSchema.optional(),
  isActive: z.boolean().optional(),
});

export type UserPreferencesInput = z.infer<typeof UserPreferencesSchema>;
export type CreateUserInput = z.infer<typeof CreateUserSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;

/**
 * Identity Types
 *
 * Module-specific TypeScript type definitions.
 */

import type { UserPreferencesInput } from './identity.schema.js';

export interface UserPreferences extends UserPreferencesInput {}

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  authProvider: 'local' | 'google' | 'microsoft' | 'saml';
  authProviderId: string | null;
  emailVerified: boolean;
  isActive: boolean;
  preferences: UserPreferences;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

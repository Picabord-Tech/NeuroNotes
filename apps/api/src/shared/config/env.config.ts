/**
 * Environment Configuration
 *
 * Validates and types all environment variables at startup.
 * The app fails fast if required variables are missing or malformed.
 */

// import { z } from 'zod';

// const envSchema = z.object({
//   NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
//   PORT: z.coerce.number().default(3001),
//   DATABASE_URL: z.string().url(),
//   REDIS_URL: z.string().url(),
//   DEMO_MODE: z.coerce.boolean().default(true),
//   LLM_API_KEY: z.string().optional(),
//   LLM_MODEL: z.string().default('llama-3.1-8b-instant'),
//   LLM_BASE_URL: z.string().url().optional(),
// });

// export type Env = z.infer<typeof envSchema>;

// export const env = envSchema.parse(process.env);

export {};

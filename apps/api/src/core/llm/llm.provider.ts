/**
 * LLM Provider Interface
 *
 * Provider-agnostic abstraction for LLM communication.
 * Implementations: GroqProvider, OpenAIProvider, DemoProvider, etc.
 */

// import { z, type ZodSchema } from 'zod';

export interface CompletionOptions {
  temperature?: number;
  maxTokens?: number;
  jsonMode?: boolean;
}

export interface LLMProvider {
  /**
   * Generate a text completion.
   */
  complete(prompt: string, options?: CompletionOptions): Promise<string>;

  /**
   * Generate a typed JSON completion, validated against a Zod schema.
   */
  // completeJSON<T>(prompt: string, schema: ZodSchema<T>, options?: CompletionOptions): Promise<T>;

  /**
   * Stream a completion token-by-token.
   */
  // stream(prompt: string, options?: CompletionOptions): AsyncIterable<string>;
}

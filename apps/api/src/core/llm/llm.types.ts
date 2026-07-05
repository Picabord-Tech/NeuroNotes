/**
 * LLM Type Definitions
 */

export interface LLMConfig {
  apiKey: string;
  baseUrl: string;
  model: string;
  demoMode: boolean;
}

// export interface LLMResponse {
//   content: string;
//   model: string;
//   usage: { promptTokens: number; completionTokens: number };
// }

export {};

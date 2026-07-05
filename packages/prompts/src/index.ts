/**
 * Prompt Templates — Public API
 *
 * Versioned, testable prompt templates for LLM interactions.
 * Prompts are separated from business logic so they can be
 * reviewed, A/B tested, and versioned independently.
 */

export interface PromptTemplate {
  version: string;
  system: string;
  template: (...args: string[]) => string;
}

// ─── Summarization ──────────────────────────────

export const MEETING_SUMMARY_V1: PromptTemplate = {
  version: '1.0.0',
  system: 'You are an AI analyst producing structured meeting summaries.',
  template: (transcript: string) =>
    `Analyze the following meeting transcript and produce a structured summary.\n\nTranscript:\n${transcript}`,
};

// ─── Chat ───────────────────────────────────────

export const MEETING_CHAT_V1: PromptTemplate = {
  version: '1.0.0',
  system: 'You are a helpful assistant analyzing a meeting transcript. Answer based on the provided context.',
  template: (context: string, query: string) =>
    `Meeting Context:\n${context}\n\nUser Question:\n${query}`,
};

// ─── Voice ──────────────────────────────────────

export const VOICE_RESPONSE_V1: PromptTemplate = {
  version: '1.0.0',
  system: 'You are a concise voice assistant. Keep responses short and conversational. Avoid markdown.',
  template: (context: string, query: string) =>
    `Meeting Context:\n${context}\n\nUser Query:\n${query}`,
};

// ─── Command Refinement ─────────────────────────

export const COMMAND_REFINE_V1: PromptTemplate = {
  version: '1.0.0',
  system: 'You are a scheduling assistant. Extract meeting details from voice commands.',
  template: (command: string) =>
    `Extract meeting details from: "${command}"\nCurrent Time: ${new Date().toISOString()}`,
};

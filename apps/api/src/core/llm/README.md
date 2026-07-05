# LLM (Core)

Provider-agnostic LLM abstraction.

- `LLMProvider` interface for text and JSON completions
- Swappable implementations (Groq, OpenAI, Anthropic, local)
- `DemoLLMProvider` for deterministic mock responses
- Used by `modules/ai/` for domain-specific AI features

This layer does NOT contain prompts or business logic.
Prompts live in `packages/prompts/`.

# Embeddings (Core)

Vector embedding generation pipeline.

Future transcript pipeline:
```
Live Buffer (Redis)
  → Minute Windows (PostgreSQL)
  → Semantic Chunk Builder
  → Embedding Generation
  → Vector Database Index
```

Embeddings are ALWAYS derived from SQL entities.
The vector database is an INDEX, not a source of truth.

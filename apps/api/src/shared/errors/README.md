# Errors (Shared)

Custom error classes and global error handler.

- `AppError` — base class with HTTP status and error code
- `NotFoundError`, `ValidationError`, `UnauthorizedError`, `ForbiddenError`
- Global Fastify error handler converts errors to HTTP responses

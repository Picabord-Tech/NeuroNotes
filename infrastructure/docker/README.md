# Docker Infrastructure

## Development

```bash
# Start PostgreSQL and Redis
docker compose -f docker-compose.dev.yml up -d

# View logs
docker compose -f docker-compose.dev.yml logs -f

# Stop
docker compose -f docker-compose.dev.yml down

# Reset (wipe data)
docker compose -f docker-compose.dev.yml down -v
```

## Production

```bash
docker compose up --build
```

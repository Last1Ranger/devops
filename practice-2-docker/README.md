# Практика 2: Docker + Docker Compose (Go + PostgreSQL)

```bash
cp .env.example .env        # задайте свои значения
docker compose config -q
docker compose up -d --build
curl -s http://localhost:8080/api/items
curl -s http://localhost:8080/health
docker compose down -v
```
Проверка размера и отсутствия shell: `docker images app-backend:1.0.0`, `docker run --rm --entrypoint sh app-backend:1.0.0` (должно завершиться ошибкой).

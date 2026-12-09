# ---------- Этап 1: сборка ----------
# Образ с компилятором Go; в финальный образ он не попадёт.
FROM golang:1.22-alpine AS builder
WORKDIR /build

# Сначала только манифесты зависимостей: слой go mod download кэшируется
# и не перекачивается, пока меняются лишь .go-файлы.
COPY go.mod go.sum ./
RUN go mod download

# Теперь исходники. CGO_ENABLED=0 -> статический бинарник (нужен для distroless/static),
# -ldflags="-s -w" убирает отладочную информацию (бинарник меньше).
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /out/app ./main.go

# ---------- Этап 2: исполнение ----------
# distroless/static: нет shell и пакетного менеджера -> минимальная поверхность атаки.
# Тег :nonroot — процесс стартует не от root (uid 65532).
FROM gcr.io/distroless/static-debian12:nonroot
WORKDIR /app
COPY --from=builder /out/app /app/app

# Только документация порта; реальный проброс делает Compose (ports).
EXPOSE 8080
USER nonroot:nonroot
ENTRYPOINT ["/app/app"]

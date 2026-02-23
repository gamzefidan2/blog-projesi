# ─── Stage 1: Bağımlılık kurulumu ve build ────────────────────────────────────
FROM node:20-alpine AS deps
WORKDIR /app

# Sadece package.json kopyala — cache'i verimli kullan
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev

# ─── Stage 2: Üretim imajı ────────────────────────────────────────────────────
FROM node:20-alpine AS runner
WORKDIR /app

# Gerekli sistem araçları (dircreate için)
RUN apk add --no-cache dumb-init

# Bağımlılıkları kopyala
COPY --from=deps /app/node_modules ./node_modules

# Uygulama kaynaklarını kopyala
COPY src/ ./src/
COPY .env* ./

# SQLite veritabanının tutulacağı kalıcı dizin
RUN mkdir -p /app/data

# Non-root kullanıcı (güvenlik)
RUN addgroup -S appgroup && adduser -S appuser -G appgroup \
    && chown -R appuser:appgroup /app
USER appuser

EXPOSE 3001

# dumb-init ile PID 1 sorunu önlenir
ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "src/app.js"]

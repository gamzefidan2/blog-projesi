# ─── Stage 1: Build ───────────────────────────────────────────────────────────
FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Tüm kaynak dosyaları kopyala ve Vite ile build et
COPY . .
RUN npm run build

# ─── Stage 2: Nginx ile statik serve ──────────────────────────────────────────
FROM nginx:1.27-alpine AS runner

# Özel Nginx yapılandırması (API'yi backend'e proxy eder)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Vite build çıktısını Nginx html dizinine kopyala
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

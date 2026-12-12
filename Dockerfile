# Stage 1: Build
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run check

# Stage 2: Production
FROM nginx:stable-alpine
# Configuration Nginx optimisée
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Copie des fichiers buildés depuis le stage précédent
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 CMD wget -q -T 3 -O /dev/null http://127.0.0.1:3000/healthz || exit 1
CMD ["nginx", "-g", "daemon off;"]

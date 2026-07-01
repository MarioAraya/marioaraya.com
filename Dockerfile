# --- Build stage: compile the static site ---
FROM node:22-alpine AS build

WORKDIR /app

# Install deps first so this layer caches when only source changes.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# output: 'export' writes the static site to /app/out
RUN npm run build

# --- Runtime stage: nginx serves the static files, no Node in the image ---
FROM nginx:1.27-alpine AS runtime

# Custom config: clean URLs, gzip, cache headers, security headers.
COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/out /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget -qO- http://localhost/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]

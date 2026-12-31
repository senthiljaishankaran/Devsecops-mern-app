# FROM node:24

# WORKDIR /usr/src/cloud-scaffold-frontend

# COPY package.json package-lock.json ./

# # Default keeps TLS verification on. Corp networks with SSL inspection can build with:
# # docker compose build --build-arg NPM_STRICT_SSL=false
# ARG NPM_STRICT_SSL=true
# RUN npm ci --no-audit --no-fund --strict-ssl=${NPM_STRICT_SSL}

# COPY . .
# RUN chown -R node:node /usr/src/cloud-scaffold-frontend
# USER node

# EXPOSE 3000

# CMD ["npm", "start"]

# syntax=docker/dockerfile:1
# Frontend image: build the static site with Node, serve it with unprivileged nginx.
ARG NODE_IMAGE=node:24-alpine
# Verify the tag exists / bump to the current stable line before building: https://hub.docker.com/r/nginxinc/nginx-unprivileged
ARG NGINX_IMAGE=nginxinc/nginx-unprivileged:1.30-alpine

# ---- 1. build ----
FROM ${NODE_IMAGE} AS build
WORKDIR /app
ARG NPM_STRICT_SSL=true
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund --strict-ssl=${NPM_STRICT_SSL}
COPY . .
# Vite bakes VITE_* values into the public JS bundle AT BUILD TIME. Never put a secret here.
# Empty = the browser calls /api on its own origin, and nginx forwards it to the backend.
ARG VITE_API_HOSTNAME=""
ENV VITE_API_HOSTNAME=${VITE_API_HOSTNAME}
RUN npm run build

# ---- 2. runtime: static files + nginx, running as a non-root user ----
FROM ${NGINX_IMAGE} AS runtime
USER root
RUN apk upgrade --no-cache
USER 101
# *.template files are run through envsubst at startup -> /etc/nginx/conf.d/default.conf
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

# Where /api requests are forwarded (override at runtime with `environment:`)
ENV BACKEND_HOST=cloud-scaffold-backend \
    BACKEND_PORT=3002

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO /dev/null http://127.0.0.1:8080/healthz || exit 1
# Base image already defines ENTRYPOINT + CMD (nginx -g 'daemon off;'), so we inherit them.
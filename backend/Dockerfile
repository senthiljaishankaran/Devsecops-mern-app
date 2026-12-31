# FROM node:24

# WORKDIR /usr/src/cloud-scaffold-backend

# COPY package.json package-lock.json ./

# # Default keeps TLS verification on. Corp networks with SSL inspection can build with:
# # docker compose build --build-arg NPM_STRICT_SSL=false
# ARG NPM_STRICT_SSL=true
# RUN npm ci --no-audit --no-fund --strict-ssl=${NPM_STRICT_SSL}

# COPY . .
# RUN chown -R node:node /usr/src/cloud-scaffold-backend
# USER node

# EXPOSE 3002

# CMD ["npm", "start"]


# syntax=docker/dockerfile:1
# Backend image: 4 stages so the final image has no compiler, no devDependencies, no source.
ARG NODE_IMAGE=node:24-alpine

# ---- 1. all dependencies (incl. dev) - needed only to compile TypeScript ----
FROM ${NODE_IMAGE} AS deps-dev
WORKDIR /app
# Keep TLS verification ON. Only set false behind a corporate proxy that intercepts TLS.
ARG NPM_STRICT_SSL=true
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund --strict-ssl=${NPM_STRICT_SSL}

# ---- 2. compile TypeScript -> dist/ ----
FROM deps-dev AS build
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# ---- 3. production dependencies only ----
FROM ${NODE_IMAGE} AS deps-prod
WORKDIR /app
ARG NPM_STRICT_SSL=true
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund --strict-ssl=${NPM_STRICT_SSL} \
 && npm cache clean --force

# ---- 4. runtime ----
FROM ${NODE_IMAGE} AS runtime
ENV NODE_ENV=production
WORKDIR /app

# tini = tiny init (PID 1). Node as PID 1 ignores SIGTERM unless the app handles it,
# so `docker stop` / ECS would wait for the kill timeout. tini forwards signals and reaps zombies.
# Patch OS packages, add tini, and remove npm/yarn.
# The application starts with node, not a package manager.
RUN apk upgrade --no-cache \
 && apk add --no-cache tini \
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
           /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
           /opt/yarn-* /usr/local/bin/yarn /usr/local/bin/yarnpkggitig

COPY --from=deps-prod --chown=node:node /app/node_modules ./node_modules
COPY --from=build     --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./

USER node
EXPOSE 3002

# No curl/wget needed: Node 24 has a global fetch().
HEALTHCHECK --interval=30s --timeout=3s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3002/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# ENTRYPOINT = the fixed executable; CMD = default arguments (easy to override at `docker run`).
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "dist/server.js"]
# Day 1 - Containerization notes

## Findings in the original setup
| # | Finding | Why it matters | Fixed by |
|---|---------|----------------|----------|
| 1 | `FROM node:24` (full Debian image, only major tag) | Large image, large OS attack surface, many scanner findings | `node:24-alpine`, tag via `ARG` (pin to a digest later) |
| 2 | Single-stage builds | Compiler, devDependencies and source ship in the final image | Multi-stage: build -> prod-deps -> runtime |
| 3 | Frontend container ran the **Vite dev server** (`npm start`) | Dev server (HMR, polling) is not a production server | Static build served by unprivileged nginx |
| 4 | Backend `npm start` = `tsc` then run, at every container start | Slow starts, needs devDependencies at runtime | Compile at build time, run `node dist/server.js` |
| 5 | No `HEALTHCHECK`, no init process | Orchestrators can't tell "running" from "healthy"; node as PID 1 ignores SIGTERM | `/api/health` + `HEALTHCHECK`, `tini` |
| 6 | `chown -R` after `COPY . .` | Duplicates every file into a new layer | `COPY --chown=node:node` |
| 7 | Compose default `TOKEN_SECRET=local-dev-only-change-me...` | A known JWT signing key if someone forgets to override | Required variable, no fallback |
| 8 | `NPM_STRICT_SSL: "false"` hard-coded in compose | npm downloads without TLS verification | Defaults to `true`, override via local `.env` |
| 9 | Root `.env` not in `.gitignore` | Easy to commit secrets | Added |
| 10 | Rate limiter behind a proxy | All users would share one IP bucket | `TRUST_PROXY_HOPS` |
| 11 | npm audit: critical/high (mongoose/mongodb driver, body-parser, joi, proxy-addr, axios, react-router...) | Known vulnerable dependencies | `npm audit fix` (see below) |
| 12 | MongoDB runs without authentication | Anyone on the Docker network can read/write | **Not fixed on Day 1** (Atlas replaces it in the AWS plan) |

## npm audit
- Frontend: 4 high -> 0 after `npm audit fix` (lockfile only).
- Backend: 3 critical/3 high/2 moderate -> 2 critical (mongoose/mongodb driver) + 2 moderate (express/qs) remain.
  They need an upstream release of the MongoDB driver; track them and re-run `npm audit` weekly.

## Verify (run on your machine)
```bash
cp .env.example .env && sed -i "s/^TOKEN_SECRET=.*/TOKEN_SECRET=$(openssl rand -hex 32)/" .env
docker compose up --build -d
docker compose ps                                   # all "healthy"
curl -s localhost:3000/healthz                      # ok
curl -s localhost:3000/api/health                   # {"status":"ok"}  (through nginx -> backend)
curl -sI localhost:3000 | grep -i -E "content-security|x-frame|nosniff"
docker images | grep cloud-scaffold
docker run --rm --entrypoint id cloud-scaffold-backend:2.0     # uid=1000(node)
docker run --rm --entrypoint id cloud-scaffold-frontend:2.0    # non-root
trivy image cloud-scaffold-backend:2.0
trivy image cloud-scaffold-frontend:2.0
```
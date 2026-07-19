# Cloud Scaffold

Full-stack cloud-native application scaffold with auth, a split frontend/backend, and ready-to-use Docker, Kubernetes, and Helm deployments.

Includes login/signup, user profile APIs, protected frontend routes, and basic backend/frontend tests.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, Vitest, React Testing Library, CSS Modules |
| Backend | Node.js, TypeScript, Express, Mongoose, Jest |
| Database | MongoDB |
| Deploy | Docker, docker-compose, Kubernetes, Helm |

## Prerequisites

- [Docker](https://www.docker.com/) (Docker Desktop includes Kubernetes on Windows/macOS)
- Copy `.env.template` → `.env` in both `backend/` and `frontend/`
- For local demos, set a strong `TOKEN_SECRET` (32+ chars), e.g. `openssl rand -hex 32`

Frontend: [localhost:3000](http://localhost:3000) · Backend API: `localhost:3002`  
Images use **Node.js 24** and **MongoDB 7**.

To run apps separately, see [frontend/README.md](frontend/README.md) and [backend/README.md](backend/README.md).

## Deploy with docker-compose

```bash
docker compose up --build
```

Stop with `docker compose down`.

API calls from the browser are proxied (`/api` → `cloud-scaffold-backend:3002`). MongoDB is only reachable on the Docker network:

```bash
docker exec -it cloud-scaffold-mongo mongosh
```

## Deploy with Kubernetes

Build images, then apply manifests from the repo root:

```bash
docker build ./backend -t cloud-scaffold-backend:1.0
docker build ./frontend -t cloud-scaffold-frontend:1.0

kubectl apply -f database
kubectl apply -f backend/backend.secret.yml
kubectl apply -f backend/backend.deployment.yml
kubectl apply -f backend/backend.service.yml
kubectl apply -f frontend/frontend.deployment.yml
kubectl apply -f frontend/frontend.service.yml
```

Useful commands:

```bash
kubectl get pods
kubectl logs deploy/cloud-scaffold-backend
kubectl delete deploy/cloud-scaffold-backend svc/cloud-scaffold-backend
```

Remove remaining resources when finished (`kubectl get pods`, `kubectl get svc`).

## Deploy with Helm

Build the same images as above, then from `chart/cloud-scaffold/charts`:

```bash
helm install cloud-scaffold-database ./database -f ./database/values.yaml
helm install cloud-scaffold-frontend ./frontend -f ./frontend/values.yaml
helm install cloud-scaffold-backend ./backend -f ./backend/values.yaml
```

Check status with `helm list` or `kubectl get all`. Update a release with `helm upgrade <release> <chart> -f <values>`.

Uninstall:

```bash
helm uninstall cloud-scaffold-backend cloud-scaffold-frontend cloud-scaffold-database
```

## API reference

Base path: `/api`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/account/signup` | No | Create a user account |
| `POST` | `/account/login` | No | Log in and receive an auth token |
| `GET` | `/profile` | Yes | Get the current user's profile |
| `PUT` | `/profile` | Yes | Update the current user's profile |

Authenticated routes expect the JWT in the `auth-token` header.

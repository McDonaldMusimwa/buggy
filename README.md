# Platform

Starter workspace for a .NET landing page, React application, .NET API, PostgreSQL,
and an Nginx reverse proxy.

## Run locally

1. Copy `.env.example` to `.env`.
2. Replace `POSTGRES_PASSWORD` with a strong local development password.
3. Start the stack with `docker compose up --watch`.
4. Open `http://localhost:8080` (or the port configured by `HTTP_PORT`).

The proxy serves the Razor Pages landing site at `/`, the React SPA at `/app/`, and
the API at `/api/`. For example, `/api/health` returns the API health response.
PostgreSQL is not exposed on the host; only the API shares its internal network.
Its data persists in the `postgres-data` volume.

Compose Watch syncs landing and API source into .NET SDK containers running
`dotnet watch`, and syncs React source into the Vite development server. Project
dependencies and Dockerfile changes rebuild only the affected service; proxy
configuration changes restart only the proxy. PostgreSQL has no watch rules, so
source edits do not restart its container. To monitor an already-running stack
without asking Compose to start it again, use `docker compose watch --no-up`.

## Project layout

- `apps/landing`: ASP.NET Core Razor Pages site.
- `apps/web`: Vite, React, and TypeScript SPA.
- `services/api`: ASP.NET Core API; authentication and application endpoints belong here.
- `infra/proxy`: Nginx routing for the local stack.
- `infra/postgres`: notes for database setup and future scripts.

The API currently has a health endpoint and a development-only OpenAPI document.
Authentication and database migrations are intentionally not implemented yet; decide
the account model and session/cookie policy before adding auth endpoints.

## Run without Docker

- API: `dotnet run --project services/api`
- Landing: `dotnet run --project apps/landing`
- Web: `cd apps/web && npm ci && npm run dev`

In this mode, the Vite app calls `/api` by default; use the Compose proxy for the
complete routed experience.

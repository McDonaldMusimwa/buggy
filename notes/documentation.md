# Platform architecture and project files

## Architecture

The project is split by responsibility:

- [`apps/landing`](../apps/landing/) is the public ASP.NET Core Razor Pages site.
- [`apps/web`](../apps/web/) is the React single-page application (SPA).
- [`services/api`](../services/api/) is the .NET API. Authentication and application
  endpoints are intended to live here, keeping the backend in one service.
- [`infra`](../infra/) contains infrastructure configuration, including proxy
  routing and PostgreSQL notes.
- [`.github/workflows`](../.github/workflows/) contains CI workflows for the API,
  landing site, and web application.

The stack runs five containers: proxy, landing site, web app, API, and PostgreSQL.
Authentication has not been split into a separate service.

## Request flow

Only the reverse proxy is published to the host. The other services are reachable
by their Compose service names on Docker's internal networks.

1. A browser request to `/` is routed by Nginx to the landing container on port
   `8080`.
2. A request to `/app/` is routed to the web container on port `80`, which serves
   the built React files.
3. The web app requests `/api/health`. The proxy forwards it to the API on port
   `8080`, removing the `/api/` prefix so the API receives `/health`.
4. The API can connect to PostgreSQL over the internal `data` network. The
   database is not published to the host and is not reachable by the proxy.

The services share one browser origin, so the SPA can call `/api` without
configuring a separate local API hostname or CORS policy.

There is currently no interactive demo route. Links back to `/` open the public
landing page; `/app/` is the sign-in screen and `/app/signup` is the sign-up screen.

## Compose configuration

[`docker-compose.yml`](../docker-compose.yml) describes how to build, connect, and
run the containers.

- `name: buggy` gives this stack a distinct Compose project name, avoiding
  collisions with generic names such as `platform`.
- Each `build.context` selects the directory used to build that service's image.
- Only the proxy publishes a host port. Its internal port `80` maps to the
  `HTTP_PORT` value from the root `.env`.
- The API waits for PostgreSQL's health check before it starts.
- The `edge` network connects the proxy and web-facing services. The internal
  `data` network connects the API and database. PostgreSQL has no host port
  mapping.
- The `postgres-data` named volume preserves database files when the container is
  recreated.

There are five services, not six: the API and authentication responsibilities
will share one .NET backend.

### Dockerfiles

A Dockerfile describes how to build one service's image. Compose describes how
that image runs alongside the other services.

- [`apps/landing/Dockerfile`](../apps/landing/Dockerfile) and
  [`services/api/Dockerfile`](../services/api/Dockerfile) use multi-stage builds.
  The .NET SDK image restores and publishes the project; a smaller ASP.NET runtime
  image runs the published output.
- [`apps/web/Dockerfile`](../apps/web/Dockerfile) uses Node to install locked
  dependencies and build the React app, then copies the output into an Nginx image
  to serve the static files. `VITE_API_BASE_URL` is supplied at build time.
- [`infra/proxy/Dockerfile`](../infra/proxy/Dockerfile) creates the Nginx image
  responsible for routing external requests to the right service.
- Each service's `.dockerignore` excludes local build outputs and dependencies
  from its Docker build context. For example,
  [`apps/web/.dockerignore`](../apps/web/.dockerignore) excludes `node_modules`
  and `dist`.

### Nginx configuration

- [`infra/proxy/nginx.conf`](../infra/proxy/nginx.conf) routes `/` to the landing
  site, `/app/` to the React app, and `/api/` to the API. Trailing slashes on its
  `proxy_pass` upstream URLs strip the public prefixes; for example,
  `/api/health` becomes `/health` at the API. Requests to `/app` and `/api`
  without a trailing slash are redirected to the slash-terminated path.
- [`apps/web/nginx.conf`](../apps/web/nginx.conf) serves the built SPA and falls
  back to `index.html` for paths handled by React's client-side router.
- [`apps/web/vite.config.ts`](../apps/web/vite.config.ts) sets `/app/` as the
  frontend asset base so the browser requests JavaScript and CSS from the correct
  path.

## Application files

### Landing site

- [`apps/landing/Program.cs`](../apps/landing/Program.cs) configures Razor Pages,
  static assets, and the ASP.NET Core request pipeline.
- [`apps/landing/Pages`](../apps/landing/Pages/) contains the Razor Pages. The
  shared page layout is in `Pages/Shared/`.
- [`apps/landing/Pages/Index.cshtml`](../apps/landing/Pages/Index.cshtml) hosts
  [`HomePageContent.razor`](../apps/landing/Pages/HomePageContent.razor) using
  static server-side rendering. The component and its isolated stylesheet,
  [`HomePageContent.razor.css`](../apps/landing/Pages/HomePageContent.razor.css),
  make up the hero, product-board mockup, developer pitch, pricing cards, and
  closing call to action.
- The home page sets its SEO title and description in `Index.cshtml`.
  [`Pages/Shared/_Layout.cshtml`](../apps/landing/Pages/Shared/_Layout.cshtml)
  renders canonical, Open Graph, and Twitter metadata for each Razor page, and
  `HomePageContent.razor` includes JSON-LD for the Buggy software and pricing plans.
- [`apps/landing/Pages/Shared/ButtonView.razor`](../apps/landing/Pages/Shared/ButtonView.razor)
  is a reusable Blazor button component. Its `ChildContent` parameter accepts
  arbitrary button content, `Color` selects a Bootstrap button variant through
  [`ButtonColor.cs`](../apps/landing/Pages/Shared/ButtonColor.cs), `Href` turns
  it into a link, and `OnClick` and `Disabled` control its button behavior.
- [`apps/landing/Pages/Shared/SiteNav.razor`](../apps/landing/Pages/Shared/SiteNav.razor)
  and [`SiteFooter.razor`](../apps/landing/Pages/Shared/SiteFooter.razor) are
  shared site components. The nav uses the reusable button for its Demo App link.
  Their `.razor.css` files define component-scoped styling. On mobile, the nav
  toggles its links with an accessible hamburger control managed by
  [`wwwroot/js/site.js`](../apps/landing/wwwroot/js/site.js).

  Example button usage inside a `.razor` component:

  ```razor
  @using Platform.Landing.Pages.Shared

  <ButtonView Color="ButtonColor.Success" OnClick="SaveChanges">
      Save changes
  </ButtonView>
  ```

  The landing project primarily uses Razor Pages. `Program.cs` registers Razor
  component rendering, and `_Layout.cshtml` renders the nav and footer components
  with static server-side rendering.
- [`apps/landing/wwwroot`](../apps/landing/wwwroot/) contains public static
  assets such as CSS, JavaScript, and images.
- [`apps/landing/Platform.Landing.csproj`](../apps/landing/Platform.Landing.csproj)
  defines the .NET project and its target framework.
- `appsettings.json` and `appsettings.Development.json` contain ASP.NET Core
  configuration. `Properties/launchSettings.json` defines local development
  launch profiles; Docker uses its own container environment settings.

### React app

- [`apps/web/package.json`](../apps/web/package.json) defines npm scripts and
  dependencies. `package-lock.json` pins dependency versions for repeatable
  installs.
- [`apps/web/src/main.tsx`](../apps/web/src/main.tsx) starts React.
  [`apps/web/src/App.tsx`](../apps/web/src/App.tsx) contains the starter screen
  and API health check.
- `src/*.css` contains the app's styles. `index.html` is the SPA's HTML entry
  point.
- `tsconfig*.json` configures TypeScript for the app and build tooling.

### API and database

- [`services/api/Program.cs`](../services/api/Program.cs) currently registers
  development-only OpenAPI and exposes `/health`.
- [`services/api/Platform.Api.csproj`](../services/api/Platform.Api.csproj)
  defines the .NET API project and its dependencies.
- `appsettings*.json` contains ASP.NET Core settings.
  [`services/api/Platform.Api.http`](../services/api/Platform.Api.http) is a
  place for sample HTTP requests.
- [`infra/postgres/README.md`](../infra/postgres/README.md) records the intended
  PostgreSQL setup.

The API currently receives a database connection string from Compose, but
database access code, migrations, and authentication have not been implemented.
The database schema is not created automatically.

## Environment, CI, and generated files

- [`.env.example`](../.env.example) is the shareable environment template. The
  actual root `.env` is local-only and contains settings such as the database
  password. [`.gitignore`](../.gitignore) excludes `.env` files and generated
  outputs from Git.
- There is also a `services/api/.env` file. The current Compose configuration
  does **not** load it; Compose uses the root `.env` for interpolation. ASP.NET
  Core does not load `.env` files automatically either.
- [`.github/workflows/api-ci.yml`](../.github/workflows/api-ci.yml),
  [`.github/workflows/landing-ci.yml`](../.github/workflows/landing-ci.yml), and
  [`.github/workflows/web-ci.yml`](../.github/workflows/web-ci.yml) build their
  respective projects in GitHub Actions when relevant files change.
- [`Platform.sln`](../Platform.sln) groups the landing and API .NET projects for
  building together.
- Folders such as `bin/`, `obj/`, `node_modules/`, and `dist/` are generated
  during builds or dependency installation, rather than being source files.

## Local ports

The host port is controlled by `HTTP_PORT` in the root `.env`. In this local
setup, it is set to `18080` because another Apache site was responding on port
`8080`:

- Landing site: `http://localhost:18080/`
- React app: `http://localhost:18080/app/`
- API health endpoint: `http://localhost:18080/api/health`

Only the proxy uses this host port. The landing and API listen on container port
`8080`; the web container listens on container port `80`.
The template in [`.env.example`](../.env.example) defaults to `8080`, so update
`HTTP_PORT` in your local `.env` if that port is already in use.

import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  Outlet,
} from '@tanstack/react-router'
import { SignInPage } from './pages/auth/SignInPage'
import { SignUpPage } from './pages/auth/SignUpPage'
import { BoardPage } from './pages/workspace/BoardPage'
import {
  AppLayout,
  WorkspacePlaceholderPage,
} from './pages/workspace/AppLayout'
import { OverviewPage } from './pages/workspace/OverviewPage'

const rootRoute = createRootRoute({
  component: Outlet,
  notFoundComponent: () => (
    <main className="auth-screen sign-in-screen">
      <section className="sign-in-card">
        <div className="auth-panel">
          <h1>Page not found</h1>
          <Link className="auth-link" to="/">
            Return to sign in
          </Link>
        </div>
      </section>
    </main>
  ),
})

const signInRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: SignInPage,
})

const signUpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/signup',
  component: SignUpPage,
})

const workspaceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: AppLayout,
})

const overviewRoute = createRoute({
  getParentRoute: () => workspaceRoute,
  path: '/',
  component: OverviewPage,
})

const boardsRoute = createRoute({
  getParentRoute: () => workspaceRoute,
  path: 'boards',
  component: BoardPage,
})

const reportsRoute = createRoute({
  getParentRoute: () => workspaceRoute,
  path: 'reports',
  component: () => <WorkspacePlaceholderPage title="Reports" />,
})

const messagesRoute = createRoute({
  getParentRoute: () => workspaceRoute,
  path: 'messages',
  component: () => <WorkspacePlaceholderPage title="Messages" />,
})

const billingRoute = createRoute({
  getParentRoute: () => workspaceRoute,
  path: 'billing',
  component: () => <WorkspacePlaceholderPage title="Billing" />,
})

const settingsRoute = createRoute({
  getParentRoute: () => workspaceRoute,
  path: 'settings',
  component: () => <WorkspacePlaceholderPage title="Settings" />,
})

const workspaceRouteTree = workspaceRoute.addChildren([
  overviewRoute,
  boardsRoute,
  reportsRoute,
  messagesRoute,
  billingRoute,
  settingsRoute,
])

const routeTree = rootRoute.addChildren([
  signInRoute,
  signUpRoute,
  workspaceRouteTree,
])

export const router = createRouter({
  routeTree,
  basepath: import.meta.env.BASE_URL.replace(/\/+$/, '') || '/',
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

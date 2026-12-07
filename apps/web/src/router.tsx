import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  Outlet,
} from '@tanstack/react-router'
import { SignInPage } from './pages/auth/SignInPage'
import { SignUpPage } from './pages/auth/SignUpPage'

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

const routeTree = rootRoute.addChildren([signInRoute, signUpRoute])

export const router = createRouter({
  routeTree,
  basepath: import.meta.env.BASE_URL.replace(/\/+$/, '') || '/',
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

import { useEffect, useState, type FormEvent } from 'react'
import { Link } from '@tanstack/react-router'
import { AuthStatusNote } from './AuthStatusNote'
import { PasswordField } from './PasswordField'

export function SignInPage() {
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.title = 'Buggy | Sign in'
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="auth-screen sign-in-screen">
      <div className="sign-in-card">
        <aside className="auth-welcome">
          <p className="auth-eyebrow">Welcome back</p>
          <h1>Pick up where you left off</h1>
          <p className="auth-welcome-copy">
            Your boards, bugs and Jobs are waiting for you.
          </p>
          <ul className="auth-benefits">
            <li>Your boards and Jobs, as you left them</li>
            <li>Notifications for new comments and assignments</li>
            <li>Saved views for My tasks, Open bugs and Overdue</li>
          </ul>
        </aside>

        <section className="auth-panel" aria-labelledby="sign-in-title">
          <h2 id="sign-in-title">Sign in to Buggy</h2>
          <p className="auth-subtitle">Use your work email.</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="signin-email">Work email</label>
            <input
              autoComplete="username"
              className="auth-input"
              id="signin-email"
              name="email"
              required
              type="email"
            />

            <PasswordField
              autoComplete="current-password"
              id="signin-password"
              label="Password"
            />

            <div className="auth-options">
              <label className="remember-option" htmlFor="remember-me">
                <input id="remember-me" name="rememberMe" type="checkbox" />
                <span>Keep me signed in</span>
              </label>
              <button className="auth-text-button" disabled type="button">
                Forgot password?
              </button>
            </div>

            <button className="auth-button" type="submit">
              Sign in
            </button>
            <AuthStatusNote action="Sign-in" submitted={submitted} />
          </form>

          <footer className="auth-footer">
            <p>
              New to Buggy?{' '}
              <Link className="auth-link" to="/signup">
                Start your 14-day free trial
              </Link>
            </p>
            <p>
              <Link className="auth-demo-link" to="/dashboard">
                Try the interactive demo
              </Link>{' '}
              with sample data
            </p>
          </footer>
        </section>
      </div>
    </main>
  )
}

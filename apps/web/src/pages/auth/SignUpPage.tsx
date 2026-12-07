import { useEffect, useState, type FormEvent } from 'react'
import { Link } from '@tanstack/react-router'
import { AuthStatusNote } from './AuthStatusNote'
import { PasswordField } from './PasswordField'

export function SignUpPage() {
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.title = 'Buggy | Sign up'
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="auth-screen">
      <div className="sign-up-screen">
        <aside className="sign-up-copy auth-welcome" aria-labelledby="trial-title">
          <p className="auth-eyebrow">14-day free trial</p>
          <h1 id="trial-title">Start your free trial</h1>
          <p className="auth-welcome-copy">
            No card needed. Then R199, R499 or R999 a month. Pick your plan later.
          </p>
          <a className="auth-secondary-button" href="/">
            Try the demo first
          </a>
        </aside>

        <section className="sign-up-panel auth-panel" aria-labelledby="sign-up-title">
          <h2 id="sign-up-title">Create your account</h2>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="signup-name">Your name</label>
            <input
              autoComplete="name"
              className="auth-input"
              id="signup-name"
              name="name"
              required
              type="text"
            />

            <label htmlFor="signup-email">Work email</label>
            <input
              autoComplete="email"
              className="auth-input"
              id="signup-email"
              name="email"
              required
              type="email"
            />

            <label htmlFor="signup-company">Company</label>
            <input
              autoComplete="organization"
              className="auth-input"
              id="signup-company"
              name="company"
              required
              type="text"
            />

            <PasswordField
              autoComplete="new-password"
              id="signup-password"
              label="Password"
              minLength={8}
            />

            <button className="auth-button" type="submit">
              Start 14-day free trial
            </button>
            <AuthStatusNote action="Account creation" submitted={submitted} />
          </form>

          <footer className="auth-footer">
            <p>
              Already have an account?{' '}
              <Link className="auth-link" to="/">
                Sign in
              </Link>
            </p>
          </footer>
        </section>
      </div>
    </main>
  )
}

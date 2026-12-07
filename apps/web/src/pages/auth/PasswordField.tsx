import { useState } from 'react'

type PasswordFieldProps = {
  id: string
  label: string
  autoComplete: 'current-password' | 'new-password'
  minLength?: number
}

export function PasswordField({
  id,
  label,
  autoComplete,
  minLength,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)

  return (
    <>
      <label className="auth-password-label" htmlFor={id}>
        {label}
      </label>
      <div className="auth-password-field">
        <input
          className="auth-password-input"
          id={id}
          name="password"
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          minLength={minLength}
          required
        />
        <button
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="password-toggle"
          onClick={() => setVisible((isVisible) => !isVisible)}
          type="button"
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
    </>
  )
}

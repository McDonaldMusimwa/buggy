type AuthStatusNoteProps = {
  action: 'Sign-in' | 'Account creation'
}

export function AuthStatusNote({ action }: AuthStatusNoteProps) {
  return (
    <p className="auth-form-note" role="status" aria-live="polite">
      {action} is not available yet. Your details will not be sent.
    </p>
  )
}

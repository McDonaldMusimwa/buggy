import { useApiHealth } from '../../api/health'

type AuthStatusNoteProps = {
  action: 'Sign-in' | 'Account creation'
  submitted: boolean
}

export function AuthStatusNote({ action, submitted }: AuthStatusNoteProps) {
  const apiHealth = useApiHealth()
  const message = submitted
    ? `${action} is not connected yet. Your details were not sent.`
    : apiHealth.isError
      ? 'The Buggy service is unavailable right now.'
      : apiHealth.isPending
        ? 'Checking the Buggy service…'
        : `${action} is not connected to an authentication service yet.`

  return (
    <p className="auth-form-note" role="status" aria-live="polite">
      {message}
    </p>
  )
}

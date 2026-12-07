import { useApiHealth } from '../../api/health'

export function ApiStatusNote() {
  const apiHealth = useApiHealth()
  const status = apiHealth.isPending
    ? 'checking…'
    : apiHealth.data === true
      ? 'available'
      : 'unavailable'

  return (
    <p className="auth-form-note" role="status" aria-live="polite">
      API health: {status}
    </p>
  )
}

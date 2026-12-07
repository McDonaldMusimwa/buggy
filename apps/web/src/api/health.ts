import { useQuery } from '@tanstack/react-query'

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

async function checkApiHealth(signal: AbortSignal): Promise<boolean> {
  const response = await fetch(`${apiBaseUrl}/health`, { signal })
  if (
    !response.ok ||
    !response.headers.get('content-type')?.includes('application/json')
  ) {
    return false
  }

  const body: unknown = await response.json()
  return (
    typeof body === 'object' &&
    body !== null &&
    'status' in body &&
    body.status === 'ok'
  )
}

export function useApiHealth() {
  return useQuery({
    queryKey: ['api', 'health'],
    queryFn: ({ signal }) => checkApiHealth(signal),
  })
}

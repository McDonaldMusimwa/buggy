import { useQuery } from '@tanstack/react-query'

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

async function checkApiHealth(signal: AbortSignal): Promise<void> {
  const response = await fetch(`${apiBaseUrl}/health`, { signal })
  if (!response.ok) {
    throw new Error(`API returned ${response.status}`)
  }
}

export function useApiHealth() {
  return useQuery({
    queryKey: ['api', 'health'],
    queryFn: ({ signal }) => checkApiHealth(signal),
    retry: 1,
    staleTime: 30_000,
  })
}

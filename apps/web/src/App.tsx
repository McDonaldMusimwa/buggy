import { useEffect, useState } from 'react'
import './App.css'

type ApiStatus = 'checking' | 'available' | 'unavailable'

function App() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>('checking')

  useEffect(() => {
    const controller = new AbortController()
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api'

    fetch(`${apiBaseUrl}/health`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`API returned ${response.status}`)
        }
        setApiStatus('available')
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return
        }
        setApiStatus('unavailable')
      })

    return () => controller.abort()
  }, [])

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/">Platform</a>
        <span className="environment">Application</span>
      </header>

      <section className="welcome">
        <p className="eyebrow">YOUR WORKSPACE</p>
        <h1>A clear starting point.</h1>
        <p className="intro">
          The React app is running and connected to the platform API.
        </p>
        <div className="status-card" role="status" aria-live="polite">
          <span className={`status-dot ${apiStatus}`} />
          <span>
            API {apiStatus === 'checking' ? 'checking…' : apiStatus}
          </span>
        </div>
      </section>
    </main>
  )
}

export default App

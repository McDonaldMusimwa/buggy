import { useEffect, useState, type ReactNode } from 'react'
import { Link, Outlet } from '@tanstack/react-router'
import { WorkspaceProjectContext } from './workspaceContext'
import './workspace.css'

type IconName =
  | 'home'
  | 'projects'
  | 'reports'
  | 'messages'
  | 'billing'
  | 'settings'
  | 'moon'
  | 'logout'
  | 'menu'
  | 'close'
  | 'bug'
  | 'bell'

const iconPaths: Record<IconName, ReactNode> = {
  home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  projects: <path d="m13 2-3 8h6l-5 12 1-9H6l7-11Z" />,
  reports: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 7v2m6-2v2m-6 4v4m6-4v4" /></>,
  messages: <path d="M4 4h16v13H8l-4 4z" />,
  billing: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18m-14 5h4" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" /></>,
  moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />,
  logout: <><path d="M10 17l5-5-5-5m5 5H3" /><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" /></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  bug: <><path d="M8 8h8a3 3 0 0 1 3 3v5a4 4 0 0 1-4 4h-2v-6h-2v6H9a4 4 0 0 1-4-4v-5a3 3 0 0 1 3-3Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2M4 12h4m8 0h4M4 17h4m8 0h4M7 3l2 3m8-3-2 3" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
}

function WorkspaceIcon({ name }: { name: IconName }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {iconPaths[name]}
    </svg>
  )
}

const navigationItems: { icon: IconName; label: string; to: string }[] = [
  { icon: 'home', label: 'Overview', to: '/dashboard' },
  { icon: 'projects', label: 'Projects', to: '/dashboard/projects' },
  { icon: 'reports', label: 'Reports', to: '/dashboard/reports' },
  { icon: 'messages', label: 'Messages', to: '/dashboard/messages' },
  { icon: 'billing', label: 'Billing', to: '/dashboard/billing' },
  { icon: 'settings', label: 'Settings', to: '/dashboard/settings' },
]

export function AppLayout() {
  const [selectedProject, setSelectedProject] = useState('All projects')
  const [darkMode, setDarkMode] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  useEffect(() => {
    document.title = 'Buggy | Workspace'
  }, [])

  return (
    <WorkspaceProjectContext.Provider value={{ selectedProject }}>
      <div className={`workspace-shell${darkMode ? ' is-dark' : ''}`}>
        <header className="workspace-mobile-header">
          <Link className="workspace-brand" to="/dashboard">
            <span className="workspace-brand-mark"><WorkspaceIcon name="bug" /></span>
            <span>Buggy</span>
          </Link>
          <button
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            className="workspace-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
          >
            <WorkspaceIcon name={mobileMenuOpen ? 'close' : 'menu'} />
          </button>
        </header>

        {mobileMenuOpen && (
          <button
            aria-label="Close navigation"
            className="workspace-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            type="button"
          />
        )}

        <aside
          aria-label="Workspace navigation"
          className={`workspace-sidebar${mobileMenuOpen ? ' is-open' : ''}`}
        >
          <Link
            className="workspace-brand workspace-desktop-brand"
            onClick={() => setMobileMenuOpen(false)}
            to="/dashboard"
          >
            <span className="workspace-brand-mark"><WorkspaceIcon name="bug" /></span>
            <span>Buggy</span>
          </Link>

          <label className="workspace-project-label" htmlFor="workspace-project">
            Project
          </label>
          <select
            className="workspace-project-select"
            id="workspace-project"
            onChange={(event) => setSelectedProject(event.target.value)}
            value={selectedProject}
          >
            <option>All projects</option>
            <option>Buggy</option>
            <option>Marketing website</option>
          </select>

          <nav aria-label="Main" className="workspace-navigation">
            {navigationItems.map((item) => (
              <Link
                activeOptions={{ exact: true }}
                activeProps={{ className: 'workspace-nav-link is-active' }}
                className="workspace-nav-link"
                key={item.to}
                inactiveProps={{ className: 'workspace-nav-link' }}
                onClick={() => setMobileMenuOpen(false)}
                to={item.to}
              >
                <WorkspaceIcon name={item.icon} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="workspace-sidebar-bottom">
            <div className="workspace-profile">
              <span aria-hidden="true" className="workspace-avatar">MC</span>
              <span className="workspace-profile-copy">
                <strong>McDonald</strong>
                <span>Owner · {selectedProject}</span>
              </span>
              <div className="workspace-notification-wrap">
                <button
                  aria-expanded={notificationsOpen}
                  aria-label="Notifications (4 unread)"
                  className="workspace-notification-button"
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  type="button"
                >
                  <WorkspaceIcon name="bell" />
                  <span className="workspace-notification-count">4</span>
                </button>
                {notificationsOpen && (
                  <div className="workspace-notification-popover" role="status">
                    <strong>Recent notifications</strong>
                    <span>4 unread notifications are ready to review.</span>
                  </div>
                )}
              </div>
            </div>
            <button
              aria-pressed={darkMode}
              className="workspace-utility-button"
              onClick={() => setDarkMode(!darkMode)}
              type="button"
            >
              <WorkspaceIcon name="moon" />
              <span>{darkMode ? 'Light mode' : 'Dark mode'}</span>
            </button>
            <Link
              className="workspace-utility-button workspace-logout"
              onClick={() => setMobileMenuOpen(false)}
              to="/"
            >
              <WorkspaceIcon name="logout" />
              <span>Logout</span>
            </Link>
          </div>
        </aside>

        <main className="workspace-main">
          <div className="workspace-demo-banner">
            Interactive demo · Sample data only
          </div>
          <div className="workspace-page">
            <Outlet />
          </div>
        </main>
      </div>
    </WorkspaceProjectContext.Provider>
  )
}

export function WorkspacePlaceholderPage({ title }: { title: string }) {
  return (
    <section className="workspace-placeholder">
      <h1>{title}</h1>
      <p>This section will be added in its own incremental app-page update.</p>
      <Link className="workspace-primary-button" to="/dashboard">
        Back to Overview
      </Link>
    </section>
  )
}

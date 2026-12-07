import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import {
  LayoutDashboard,
  CloudSun,
  Activity,
  MapPin,
  Newspaper,
  TrendingUp,
  Menu,
  Sun,
  Moon,
  Search,
  Command,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useTheme } from '../store/ThemeContext'
import CommandPalette from './CommandPalette'

const navigation = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/weather', label: 'Weather', icon: CloudSun },
  { path: '/earthquake', label: 'Earthquake', icon: Activity },
  { path: '/map', label: 'Map', icon: MapPin },
  { path: '/news', label: 'News', icon: Newspaper },
  { path: '/finance', label: 'Finance', icon: TrendingUp },
]

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [commandOpen, setCommandOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const location = useLocation()
  const { theme, toggleTheme } = useTheme()

  // Responsive handler - runs on mount + resize
  const handleResize = useCallback(() => {
    const mobile = window.innerWidth < 1024
    setIsMobile(mobile)
    if (mobile) {
      setSidebarOpen(false)
    } else {
      setSidebarOpen(true)
    }
  }, [])

  useEffect(() => {
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [handleResize])

  // Close sidebar on mobile when navigating
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false)
    }
  }, [location, isMobile])

  // Command Palette: Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCommandOpen(true)
      }
      if (e.key === 'Escape') {
        setCommandOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const toggleSidebar = () => setSidebarOpen(prev => !prev)

  // Compute classes
  const isSidebarExpanded = sidebarOpen || isMobile
  const sidebarWidth = isSidebarExpanded ? 'w-64' : 'w-16'
  const sidebarTransform = isMobile && !sidebarOpen ? '-translate-x-full' : 'translate-x-0'
  const mainMargin = isMobile ? '' : (sidebarOpen ? 'lg:pl-64' : 'lg:pl-16')

  return (
    <div className="min-h-screen bg-nexus-bg">
      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen
          bg-nexus-surface border-r border-nexus-border
          transition-all duration-300 ease-out
          flex flex-col overflow-hidden
          ${sidebarWidth} ${sidebarTransform}
        `}
        aria-label="Main navigation"
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Header: Logo + Toggle Button */}
          <div className="flex items-center justify-between px-4 py-4 border-b border-nexus-border flex-shrink-0 min-w-0">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              {/* Logo Icon - ALWAYS visible */}
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-nexus-primary to-nexus-secondary flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-nexus-bg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  <circle cx="12" cy="12" r="4" strokeWidth={2} />
                </svg>
              </div>
              {/* Logo Text - only when expanded */}
              {isSidebarExpanded && (
                <div className="overflow-hidden min-w-0">
                  <h1 className="text-xl font-bold text-nexus-text tracking-tight whitespace-nowrap">NEXUS</h1>
                  <p className="text-xs text-nexus-muted uppercase tracking-wider whitespace-nowrap">Intelligence Dashboard</p>
                </div>
              )}
            </div>

            {/* Toggle Button - FIXED: always clickable, high z-index */}
            <button
              onClick={toggleSidebar}
              className={`
                p-2 rounded-lg bg-nexus-bg border border-nexus-border hover:bg-nexus-border transition-colors
                flex-shrink-0 w-10 h-10 flex items-center justify-center
                relative z-10
                ${!isSidebarExpanded ? 'ml-auto' : ''}
              `}
              aria-label={isSidebarExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
              aria-expanded={isSidebarExpanded}
              type="button"
            >
              {isSidebarExpanded ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Main menu">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => { if (isMobile) setSidebarOpen(false) }}
                  className={`
                    flex items-center gap-3 px-3 py-3 rounded-lg
                    transition-all duration-200
                    ${isActive
                      ? 'bg-nexus-primary/10 text-nexus-primary border border-nexus-primary/20'
                      : 'text-nexus-muted hover:text-nexus-text hover:bg-nexus-border/30'
                    }
                  `}
                  aria-current={isActive ? 'page' : undefined}
                  title={!isSidebarExpanded ? item.label : undefined}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                  {isSidebarExpanded && <span className="font-medium truncate">{item.label}</span>}
                </NavLink>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-nexus-border flex-shrink-0">
            {isSidebarExpanded ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-nexus-muted">v0.1.0-alpha</div>
                  <button
                    onClick={toggleTheme}
                    className="p-2 rounded-lg bg-nexus-bg border border-nexus-border hover:bg-nexus-border transition-colors"
                    aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    type="button"
                  >
                    {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                  </button>
                </div>
                <p className="text-xs text-nexus-muted text-center">
                  Nepal, Connected Through Intelligence
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg bg-nexus-bg border border-nexus-border hover:bg-nexus-border transition-colors"
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  type="button"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                <span className="text-xs text-nexus-muted">v0.1.0-alpha</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`min-h-screen transition-all duration-300 ease-out ${mainMargin}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-nexus-surface/80 backdrop-blur-xl border-b border-nexus-border">
          <div className="flex items-center justify-between h-16 px-4 lg:px-6">
            <div className="flex items-center gap-4">
              {/* Mobile Hamburger - ONLY on mobile */}
              {isMobile && (
                <button
                  onClick={toggleSidebar}
                  className="p-2 rounded-lg bg-nexus-bg border border-nexus-border hover:bg-nexus-border transition-colors"
                  aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={sidebarOpen}
                  type="button"
                >
                  <Menu className="w-5 h-5" />
                </button>
              )}

              {/* Global Search */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-nexus-bg border border-nexus-border rounded-lg flex-1 max-w-md">
                <Search className="w-4 h-4 text-nexus-muted" aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search locations, modules..."
                  className="bg-transparent border-none outline-none text-sm text-nexus-text placeholder:text-nexus-muted w-full"
                  aria-label="Global search"
                />
                <kbd className="text-xs text-nexus-muted px-1.5 py-0.5 bg-nexus-border rounded font-mono">
                  <Command className="w-3 h-3 inline-block mr-1" /> K
                </kbd>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Theme Toggle in Top Bar */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-nexus-bg border border-nexus-border hover:bg-nexus-border transition-colors"
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                type="button"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Time Display */}
              <TimeDisplay />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 lg:p-6" id="main-content">
          <Outlet />
        </main>
      </div>

      {/* Command Palette */}
      <CommandPalette isOpen={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  )
}

function TimeDisplay() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-nexus-bg border border-nexus-border rounded-lg font-mono text-sm text-nexus-text">
      {time.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Asia/Kathmandu',
      })}
      <span className="text-nexus-muted text-xs">NPT</span>
    </div>
  )
}
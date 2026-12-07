import { useState, useEffect } from 'react'
import { LayoutDashboard, CloudSun, Activity, MapPin, Newspaper, TrendingUp, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import WeatherWidget from '../../components/WeatherWidget'

const modules = [
  { path: '/weather', label: 'Weather Intelligence', desc: 'Live conditions, forecasts & charts', icon: CloudSun, color: 'from-blue-500 to-cyan-500' },
  { path: '/earthquake', label: 'Earthquake Monitor', desc: 'Real-time seismic activity tracking', icon: Activity, color: 'from-red-500 to-orange-500' },
  { path: '/map', label: 'Interactive Map', desc: 'Geographical layers & overlays', icon: MapPin, color: 'from-green-500 to-emerald-500' },
  { path: '/news', label: 'News Intelligence', desc: 'Headlines from Nepali sources', icon: Newspaper, color: 'from-purple-500 to-violet-500' },
  { path: '/finance', label: 'Financial Intelligence', desc: 'Market data & indicators', icon: TrendingUp, color: 'from-yellow-500 to-amber-500' },
]

// Placeholder widgets for modules not yet implemented
function EarthquakeWidget() {
  return (
    <div className="stat-card animate-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-nexus-text">Seismic Activity</h3>
        <Activity className="w-5 h-5 text-nexus-muted" />
      </div>
      <div className="text-center text-nexus-muted py-6">
        <Activity className="w-12 h-12 mx-auto mb-3 text-nexus-border" />
        <p className="mb-2">USGS integration coming in Phase 7</p>
        <p className="text-xs">Will show recent Nepal-region quakes</p>
      </div>
    </div>
  )
}

function NewsWidget() {
  return (
    <div className="stat-card animate-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-nexus-text">Top Headlines</h3>
        <Newspaper className="w-5 h-5 text-nexus-muted" />
      </div>
      <div className="text-center text-nexus-muted py-6">
        <Newspaper className="w-12 h-12 mx-auto mb-3 text-nexus-border" />
        <p className="mb-2">RSS feeds coming in Phase 9</p>
        <p className="text-xs">Nepali news sources</p>
      </div>
    </div>
  )
}

function FinanceWidget() {
  return (
    <div className="stat-card animate-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-nexus-text">Market Snapshot</h3>
        <TrendingUp className="w-5 h-5 text-nexus-muted" />
      </div>
      <div className="text-center text-nexus-muted py-6">
        <TrendingUp className="w-12 h-12 mx-auto mb-3 text-nexus-border" />
        <p className="mb-2">NEPSE data coming in Phase 10</p>
        <p className="text-xs">Market indices & movers</p>
      </div>
    </div>
  )
}

function MapWidget() {
  return (
    <div className="stat-card animate-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-nexus-text">Map Overview</h3>
        <MapPin className="w-5 h-5 text-nexus-muted" />
      </div>
      <div className="text-center text-nexus-muted py-6">
        <MapPin className="w-12 h-12 mx-auto mb-3 text-nexus-border" />
        <p className="mb-2">Leaflet map coming in Phase 8</p>
        <p className="text-xs">Nepal-centered with overlays</p>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [lastUpdated, setLastUpdated] = useState('--:--:--')

  // Update timestamp every second
  useEffect(() => {
    const updateTime = () => {
      setLastUpdated(new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Asia/Kathmandu',
      }))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6 animate-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-nexus-text tracking-tight">NEXUS Command Center</h1>
          <p className="text-nexus-muted mt-1">Nepal's Live Intelligence Dashboard</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-nexus-muted font-mono">
          <span className="relative flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-nexus-secondary animate-pulse" />
            LIVE
          </span>
          <span className="px-2 py-1 bg-nexus-bg border border-nexus-border rounded">NPT</span>
        </div>
      </div>

      {/* Real Data Widgets Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <WeatherWidget cityKey="kathmandu" />
        <EarthquakeWidget />
      </div>

      {/* Module Navigation Grid */}
      <div>
        <h2 className="text-lg font-semibold text-nexus-text mb-4 flex items-center gap-2">
          <LayoutDashboard className="w-5 h-5" />
          Intelligence Modules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link to="/weather" className="stat-card group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{ background: 'linear-gradient(to bottom right, #3b82f6, #06b6d4)' }} />
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-500 group-hover:scale-110 transition-transform duration-300">
                  <CloudSun className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-nexus-text mb-1">Weather Intelligence</h3>
              <p className="text-sm text-nexus-muted">Detailed forecasts, charts & alerts</p>
            </div>
          </Link>

          <Link to="/earthquake" className="stat-card group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{ background: 'linear-gradient(to bottom right, #ef4444, #f97316)' }} />
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-red-500 to-orange-500 group-hover:scale-110 transition-transform duration-300">
                  <Activity className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-nexus-text mb-1">Earthquake Monitor</h3>
              <p className="text-sm text-nexus-muted">Seismic tracking & history</p>
            </div>
          </Link>

          <Link to="/map" className="stat-card group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{ background: 'linear-gradient(to bottom right, #22c55e, #10b981)' }} />
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-green-500 to-emerald-500 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-nexus-text mb-1">Interactive Map</h3>
              <p className="text-sm text-nexus-muted">Geographical layers & overlays</p>
            </div>
          </Link>

          <Link to="/news" className="stat-card group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{ background: 'linear-gradient(to bottom right, #a855f7, #8b5cf6)' }} />
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-500 to-violet-500 group-hover:scale-110 transition-transform duration-300">
                  <Newspaper className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-nexus-text mb-1">News Intelligence</h3>
              <p className="text-sm text-nexus-muted">Headlines & category feeds</p>
            </div>
          </Link>

          <Link to="/finance" className="stat-card group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{ background: 'linear-gradient(to bottom right, #eab308, #f59e0b)' }} />
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-yellow-500 to-amber-500 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-nexus-text mb-1">Financial Intelligence</h3>
              <p className="text-sm text-nexus-muted">Market data & indicators</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Status Bar */}
      <div className="glass-panel p-4">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-4 text-nexus-muted">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-nexus-secondary" />
              All systems operational
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-nexus-primary" />
              5 modules loaded
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-nexus-accent" />
              API: Connected
            </span>
          </div>
          <div className="flex items-center gap-2 text-nexus-muted font-mono">
            Last updated: <span>{lastUpdated}</span> NPT
            <button onClick={() => window.location.reload()} className="p-1 hover:bg-nexus-border/30 rounded" aria-label="Refresh all">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
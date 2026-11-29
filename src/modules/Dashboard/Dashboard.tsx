import { LayoutDashboard, CloudSun, Activity, MapPin, Newspaper, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'

const modules = [
  { path: '/weather', label: 'Weather Intelligence', desc: 'Live conditions, forecasts & charts', icon: CloudSun, color: 'from-blue-500 to-cyan-500' },
  { path: '/earthquake', label: 'Earthquake Monitor', desc: 'Real-time seismic activity tracking', icon: Activity, color: 'from-red-500 to-orange-500' },
  { path: '/map', label: 'Interactive Map', desc: 'Geographical layers & overlays', icon: MapPin, color: 'from-green-500 to-emerald-500' },
  { path: '/news', label: 'News Intelligence', desc: 'Headlines from Nepali sources', icon: Newspaper, color: 'from-purple-500 to-violet-500' },
  { path: '/finance', label: 'Financial Intelligence', desc: 'Market data & indicators', icon: TrendingUp, color: 'from-yellow-500 to-amber-500' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-in">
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map((module) => {
          const Icon = module.icon
          return (
            <Link
              key={module.path}
              to={module.path}
              className="stat-card group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{ background: `linear-gradient(to bottom right, ${module.color.replace('from-', '').replace('to-', '')})` }} />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className={`
                    w-12 h-12 rounded-xl flex items-center justify-center
                    bg-gradient-to-br ${module.color}
                    group-hover:scale-110 transition-transform duration-300
                  `}>
                    <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-nexus-text mb-1">{module.label}</h3>
                <p className="text-sm text-nexus-muted">{module.desc}</p>
              </div>
            </Link>
          )
        })}
      </div>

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
          <div className="text-nexus-muted font-mono">
            Last updated: <span id="last-updated">--:--:--</span> NPT
          </div>
        </div>
      </div>
    </div>
  )
}
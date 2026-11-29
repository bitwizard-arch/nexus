import { Activity, RefreshCw } from 'lucide-react'
import { useState } from 'react'

export default function Earthquake() {
  const [magnitudeFilter, setMagnitudeFilter] = useState('all')

  return (
    <div className="space-y-6 animate-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-nexus-text tracking-tight">Earthquake Monitor</h1>
          <p className="text-nexus-muted mt-1">Real-time seismic activity tracking for Nepal region</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={magnitudeFilter}
            onChange={e => setMagnitudeFilter(e.target.value)}
            className="input-field w-auto"
          >
            <option value="all">All Magnitudes</option>
            <option value="4">M4.0+</option>
            <option value="5">M5.0+</option>
            <option value="6">M6.0+</option>
          </select>
          <button className="btn-secondary">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="glass-card p-6 text-center text-nexus-muted">
        <Activity className="w-12 h-12 mx-auto mb-4 text-nexus-border" />
        <h3 className="text-lg font-medium text-nexus-text mb-2">Earthquake Module</h3>
        <p className="mb-4">USGS API integration coming in Phase 7</p>
        <div className="text-sm">
          Filter: <span className="font-mono text-nexus-primary">{magnitudeFilter === 'all' ? 'All' : `M${magnitudeFilter}+`}</span>
        </div>
      </div>
    </div>
  )
}
import { TrendingUp, BarChart3, RefreshCw } from 'lucide-react'
import { useState } from 'react'

export default function Finance() {
  const [view, setView] = useState('overview')

  return (
    <div className="space-y-6 animate-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-nexus-text tracking-tight">Financial Intelligence</h1>
          <p className="text-nexus-muted mt-1">Nepalese market data & economic indicators</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={view}
            onChange={e => setView(e.target.value)}
            className="input-field w-auto"
          >
            <option value="overview">Market Overview</option>
            <option value="companies">Listed Companies</option>
            <option value="indices">Indices</option>
          </select>
          <button className="btn-secondary">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="glass-card p-6 text-center text-nexus-muted">
        <TrendingUp className="w-12 h-12 mx-auto mb-4 text-nexus-border" />
        <h3 className="text-lg font-medium text-nexus-text mb-2">Finance Module</h3>
        <p className="mb-4">NEPSE data integration coming in Phase 10</p>
        <div className="text-sm">
          View: <span className="font-mono text-nexus-primary capitalize">{view}</span>
        </div>
      </div>
    </div>
  )
}
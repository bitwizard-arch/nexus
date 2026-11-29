import { CloudSun, Search, RefreshCw } from 'lucide-react'
import { useState } from 'react'

export default function Weather() {
  const [city, setCity] = useState('Kathmandu')

  return (
    <div className="space-y-6 animate-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-nexus-text tracking-tight">Weather Intelligence</h1>
          <p className="text-nexus-muted mt-1">Live conditions, forecasts & atmospheric data for Nepal</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={city}
            onChange={e => setCity(e.target.value)}
            className="input-field w-auto"
          >
            <option value="Kathmandu">Kathmandu</option>
            <option value="Pokhara">Pokhara</option>
            <option value="Biratnagar">Biratnagar</option>
            <option value="Lalitpur">Lalitpur</option>
            <option value="Bharatpur">Bharatpur</option>
          </select>
          <button className="btn-secondary">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="glass-card p-6 text-center text-nexus-muted">
        <CloudSun className="w-12 h-12 mx-auto mb-4 text-nexus-border" />
        <h3 className="text-lg font-medium text-nexus-text mb-2">Weather Module</h3>
        <p className="mb-4">Open-Meteo integration coming in Phase 6</p>
        <div className="text-sm">
          Selected: <span className="font-mono text-nexus-primary">{city}</span>
        </div>
      </div>
    </div>
  )
}
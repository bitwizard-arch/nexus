import { MapPin, Layers, RefreshCw } from 'lucide-react'
import { useState } from 'react'

export default function Map() {
  const [layer, setLayer] = useState('standard')

  return (
    <div className="space-y-6 animate-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-nexus-text tracking-tight">Interactive Map</h1>
          <p className="text-nexus-muted mt-1">Geographical intelligence & location-based overlays</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={layer}
            onChange={e => setLayer(e.target.value)}
            className="input-field w-auto"
          >
            <option value="standard">Standard</option>
            <option value="satellite">Satellite</option>
            <option value="terrain">Terrain</option>
          </select>
          <button className="btn-secondary">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="glass-card p-6 text-center text-nexus-muted relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-nexus-border/10 to-transparent" />
        <MapPin className="w-12 h-12 mx-auto mb-4 text-nexus-border relative z-10" />
        <h3 className="text-lg font-medium text-nexus-text mb-2 relative z-10">Map Module</h3>
        <p className="mb-4 relative z-10">Leaflet integration coming in Phase 8</p>
        <div className="text-sm relative z-10">
          Layer: <span className="font-mono text-nexus-primary capitalize">{layer}</span>
        </div>
      </div>
    </div>
  )
}
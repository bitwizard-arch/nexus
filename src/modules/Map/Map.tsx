import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import { useEffect, useMemo, useState } from 'react'
import * as L from 'leaflet'
import { MapPin, Layers, RefreshCw, AlertTriangle, Circle } from 'lucide-react'
import { useEarthquake } from '../../hooks/useEarthquake'
import { SelectDropdown } from '../../components/navigation/Dropdown'
import { Card, Badge, Button } from '../../components'
import { isInNepalRegion, formatRelativeTime, getMagnitudeColor, getMagnitudeBg } from '../../services/earthquakeService'

// Nepal center coordinates
const NEPAL_CENTER: [number, number] = [28.3949, 84.1240]
const NEPAL_BOUNDS: [[number, number], [number, number]] = [[26.0, 80.0], [31.0, 89.0]]

// Tile layer configurations
const TILE_LAYERS = {
  standard: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '© OpenStreetMap contributors',
    name: 'Standard',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: '© Esri, Maxar, Earthstar Geographics',
    name: 'Satellite',
  },
  terrain: {
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: '© OpenTopoMap contributors',
    name: 'Terrain',
  },
} as const

type TileLayerKey = keyof typeof TILE_LAYERS

// Map viewport controller for fit bounds
function MapViewport({ bounds }: { bounds?: [[number, number], [number, number]] }) {
  const map = useMap()
  useEffect(() => {
    if (bounds) {
      map.fitBounds(bounds, { padding: [20, 20], maxZoom: 10 })
    }
  }, [map, bounds])
  return null
}

// Leaflet Polygon component
function Polygon({ positions, ...props }: { positions: [number, number][] } & Record<string, unknown>) {
  const map = useMap()
  useEffect(() => {
    const polygon = L.polygon(positions, props).addTo(map)
    return () => {
      map.removeLayer(polygon)
    }
  }, [map, positions, props])
  return null
}

// Helper components
function StatRow({ label, value, color = 'var(--nexus-text)' }: { label: string; value: string | number; color?: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-nexus-muted">{label}</span>
      <span className="font-mono font-medium" style={{ color }}>{value}</span>
    </div>
  )
}

function MagnitudeLegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: `var(--${color})` }} />
      <span className="text-nexus-text">{label}</span>
    </div>
  )
}

export default function Map() {
  const [activeLayer, setActiveLayer] = useState<TileLayerKey>('standard')
  const [showEarthquakes, setShowEarthquakes] = useState(true)
  const [selectedQuake, setSelectedQuake] = useState<string | null>(null)

  const { earthquakes, loading, error, refetch } = useEarthquake({ limit: 100 })

  // Filter earthquakes to Nepal region for map display
  const nepalQuakes = useMemo(() =>
    earthquakes.filter(isInNepalRegion),
  [earthquakes])

  // Layer options for dropdown
  const layerOptions = Object.entries(TILE_LAYERS).map(([key, config]) => ({
    value: key as TileLayerKey,
    label: config.name,
  }))

  if (loading) {
    return (
      <div className="space-y-6 animate-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-nexus-text tracking-tight">Interactive Map</h1>
            <p className="text-nexus-muted mt-1">Geographical intelligence & location-based overlays</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 border-2 border-nexus-primary/50 border-t-nexus-primary rounded-full animate-spin" />
          </div>
        </div>
        <div className="h-[600px] bg-nexus-border/30 rounded-xl animate-pulse" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-6 animate-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-nexus-text tracking-tight">Interactive Map</h1>
            <p className="text-nexus-muted mt-1">Geographical intelligence & location-based overlays</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={refetch} leftIcon={<RefreshCw className="w-4 h-4" />}>
              Retry
            </Button>
          </div>
        </div>
        <div className="h-[600px] flex items-center justify-center bg-nexus-surface/50 rounded-xl border border-nexus-border/50">
          <div className="text-center text-nexus-muted p-8">
            <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-nexus-accent" />
            <p className="text-lg mb-2">Failed to load map data</p>
            <Button variant="secondary" onClick={refetch} leftIcon={<RefreshCw className="w-4 h-4" />}>
              Try Again
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const currentTileConfig = TILE_LAYERS[activeLayer]

  return (
    <div className="space-y-6 animate-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-nexus-text tracking-tight">Interactive Map</h1>
          <p className="text-nexus-muted mt-1">Geographical intelligence & location-based overlays</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <SelectDropdown
            value={activeLayer}
            placeholder="Map Layer"
            options={layerOptions}
            onChange={(v: string) => setActiveLayer(v as TileLayerKey)}
            className="w-auto min-w-[140px]"
          />
          <label className="flex items-center gap-2 text-sm text-nexus-text cursor-pointer">
            <input
              type="checkbox"
              checked={showEarthquakes}
              onChange={e => setShowEarthquakes(e.target.checked)}
              className="w-4 h-4 accent-nexus-primary rounded border-nexus-border/50"
            />
            Earthquakes ({nepalQuakes.length})
          </label>
          <Button variant="secondary" onClick={refetch} leftIcon={<RefreshCw className="w-4 h-4" />}>
            Refresh
          </Button>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative h-[600px] rounded-xl overflow-hidden bg-nexus-surface border border-nexus-border/50">
        <MapContainer
          center={NEPAL_CENTER}
          zoom={7}
          maxBounds={NEPAL_BOUNDS}
          maxBoundsViscosity={0.9}
          scrollWheelZoom={true}
          className="h-full w-full"
          attributionControl={false}
        >
          <TileLayer
            url={currentTileConfig.url}
            attribution={currentTileConfig.attribution}
            maxZoom={19}
            minZoom={3}
          />

          {/* Fit to Nepal bounds on mount */}
          <MapViewport bounds={NEPAL_BOUNDS} />

          {/* Earthquake Markers */}
          {showEarthquakes && nepalQuakes.map((quake) => {
            const [lon, lat, depth] = quake.geometry.coordinates
            const isNepal = isInNepalRegion(quake)
            const isSelected = selectedQuake === quake.id
            const magnitude = quake.mag

            const handleMarkerClick = () => {
              setSelectedQuake(isSelected ? null : quake.id)
            }

            return (
              <Marker
                key={quake.id}
                position={[lat, lon]}
                eventHandlers={{ click: handleMarkerClick }}
              >
                <div className={`
                  flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200 cursor-pointer
                  ${getMagnitudeBg(magnitude)} border-current
                  ${isSelected ? 'scale-150 shadow-lg shadow-current/30' : 'hover:scale-125'}
                `} style={{ backgroundColor: 'transparent' }}>
                  <div className={`
                    w-3 h-3 rounded-full
                    ${magnitude >= 6 ? 'bg-red-500' : magnitude >= 5 ? 'bg-orange-500' : magnitude >= 4 ? 'bg-yellow-500' : 'bg-green-500'}
                  `} />
                </div>
                {isSelected && (
                  <Popup
                    className="nexus-popup"
                    autoClose={false}
                    closeButton={false}
                    offset={[0, -15]}
                  >
                    <div className="p-2 min-w-[240px]">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="font-semibold text-nexus-text">{quake.place}</h4>
                        <button
                          onClick={() => setSelectedQuake(null)}
                          className="p-1 text-nexus-muted hover:text-nexus-text transition-colors"
                          aria-label="Close"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`
                          px-2 py-1 rounded-full text-xs font-bold
                          ${getMagnitudeBg(magnitude)} ${getMagnitudeColor(magnitude).replace('text-', '')}
                        `}>
                          M{magnitude}
                        </span>
                        {isNepal && (
                          <Badge variant="success" size="sm" dot>Nepal Region</Badge>
                        )}
                        {quake.alert && (
                          <Badge variant="warning" size="sm" dot>Alert: {quake.alert}</Badge>
                        )}
                      </div>
                      <div className="space-y-1 text-sm text-nexus-muted mb-2">
                        <div className="flex items-center gap-1">
                          <Circle className="w-3.5 h-3.5" />
                          <span>{lat.toFixed(3)}°N, {Math.abs(lon).toFixed(3)}°{lon >= 0 ? 'E' : 'W'}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>Depth: {depth} km</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{formatRelativeTime(quake.time)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-2 border-t border-nexus-border/30">
                        <a
                          href={quake.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 btn-secondary text-xs text-center py-1.5"
                        >
                          View on USGS
                        </a>
                        <a
                          href={quake.detail}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 btn-secondary text-xs text-center py-1.5 bg-transparent border-nexus-border/50 hover:border-nexus-primary/50"
                        >
                          Detail JSON
                        </a>
                      </div>
                    </div>
                  </Popup>
                )}
              </Marker>
            )
          })}

          {/* Nepal boundary indicator */}
          <Polygon
            positions={[
              [26.0, 80.0],
              [26.0, 89.0],
              [31.0, 89.0],
              [31.0, 80.0],
            ]}
            color="var(--nexus-primary)"
            weight={2}
            dashArray="8, 8"
            fill={false}
            opacity={0.6}
          />
        </MapContainer>

        {/* Legend */}
        <div className="absolute bottom-4 right-4 z-10 glass-card p-3 min-w-[160px]">
          <div className="font-medium text-nexus-text mb-2 flex items-center gap-2">
            <Circle className="w-4 h-4 text-nexus-primary" />
            Earthquake Magnitude
          </div>
          <div className="space-y-1.5 text-sm">
            <MagnitudeLegendItem color="red-500" label="M6.0+ Major" />
            <MagnitudeLegendItem color="orange-500" label="M5.0-5.9 Strong" />
            <MagnitudeLegendItem color="yellow-500" label="M4.0-4.9 Moderate" />
            <MagnitudeLegendItem color="green-500" label="M<4.0 Minor" />
          </div>
          <div className="mt-2 pt-2 border-t border-nexus-border/30">
            <div className="flex items-center gap-1.5 text-xs text-nexus-muted">
              <div className="w-4 h-4 border-2 border-dashed border-nexus-primary rounded" />
              Nepal Region Boundary
            </div>
          </div>
        </div>

        {/* Stats Panel */}
        <div className="absolute top-4 left-4 z-10 glass-card p-3 min-w-[180px]">
          <div className="font-medium text-nexus-text mb-2">Live Stats</div>
          <div className="space-y-1.5 text-sm">
            <StatRow label="Total Events" value={earthquakes.length} />
            <StatRow label="Nepal Region" value={nepalQuakes.length} color="green-500" />
            <StatRow label="Worldwide" value={earthquakes.length - nepalQuakes.length} color="var(--nexus-primary)" />
            {nepalQuakes.length > 0 && (
              <StatRow
                label="Largest in Nepal"
                value={`${Math.max(...nepalQuakes.map(q => q.mag)).toFixed(1)} M`}
                color="var(--nexus-accent)"
              />
            )}
          </div>
        </div>
      </div>

      {/* Info Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="glass">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-nexus-primary/20 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-nexus-primary" />
            </div>
            <div>
              <p className="text-sm text-nexus-muted">Nepal Center</p>
              <p className="font-mono text-nexus-text">28.39°N, 84.12°E</p>
            </div>
          </div>
        </Card>
        <Card variant="glass">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-nexus-secondary/20 flex items-center justify-center">
              <Layers className="w-5 h-5 text-nexus-secondary" />
            </div>
            <div>
              <p className="text-sm text-nexus-muted">Map Layer</p>
              <p className="font-mono text-nexus-text capitalize">{currentTileConfig.name}</p>
            </div>
          </div>
        </Card>
        <Card variant="glass">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-nexus-accent/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-nexus-accent" />
            </div>
            <div>
              <p className="text-sm text-nexus-muted">Data Source</p>
              <p className="font-mono text-nexus-text">USGS Earthquake API</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
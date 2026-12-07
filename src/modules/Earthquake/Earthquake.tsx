import { useState, useMemo } from 'react'
import { Activity, RefreshCw, Filter, MapPin, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react'
import { useEarthquake } from '../../hooks/useEarthquake'
import {
  Card,
  Badge,
  Select,
  HorizontalBarChart,
  Skeleton,
} from '../../components'
import { SelectDropdown } from '../../components/navigation/Dropdown'
import {
  formatRelativeTime,
  getMagnitudeColor,
  getMagnitudeBg,
  isInNepalRegion,
} from '../../services/earthquakeService'

const MAGNITUDE_FILTERS = [
  { value: '', label: 'All Magnitudes' },
  { value: '4', label: 'M4.0+' },
  { value: '5', label: 'M5.0+' },
  { value: '6', label: 'M6.0+' },
  { value: '7', label: 'M7.0+' },
]

const TIME_FILTERS = [
  { value: '', label: 'All Time' },
  { value: '1h', label: 'Past Hour' },
  { value: '24h', label: 'Past 24 Hours' },
  { value: '7d', label: 'Past 7 Days' },
  { value: '30d', label: 'Past 30 Days' },
]

export default function Earthquake() {
  const [magFilter, setMagFilter] = useState('')
  const [timeFilter, setTimeFilter] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const {
    earthquakes,
    loading,
    error,
    refetch,
  } = useEarthquake({ minmagnitude: magFilter ? Number(magFilter) : undefined })

  // Apply time filter client-side
  const filteredQuakes = useMemo(() => {
    if (!timeFilter) return earthquakes
    const now = Date.now()
    const hours = parseInt(timeFilter.replace('h', '').replace('d', '')) * (timeFilter.includes('d') ? 24 : 1)
    const cutoff = now - hours * 3600000
    return earthquakes.filter(q => q.time >= cutoff)
  }, [earthquakes, timeFilter])

  // Magnitude distribution for chart
  const magDistribution = useMemo(() => {
    const bins = [0, 1, 2, 3, 4, 5, 6, 7, 8]
    return bins.map((min, i) => {
      const max = bins[i + 1] ?? 10
      const count = filteredQuakes.filter(q => {
        const mag = q.mag
        return mag >= min && mag < max
      }).length
      return { name: `${min}-${max}`, value: count, color: `var(--nexus-${min >= 6 ? 'accent' : min >= 4 ? 'primary' : 'secondary'})` }
    }).filter(d => d.value > 0)
  }, [filteredQuakes])

  // Nepal vs World counts
  const nepalCount = filteredQuakes.filter(isInNepalRegion).length
  const worldCount = filteredQuakes.length - nepalCount

  if (loading) {
    return (
      <div className="space-y-6 animate-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <Skeleton variant="text" width="40%" />
          <Skeleton variant="text" width="30%" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Skeleton variant="rectangular" height="200" />
          <Skeleton variant="rectangular" height="200" className="md:col-span-2" />
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map(i => <Skeleton variant="rectangular" key={i} height="80" />)}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-nexus-muted">
        <AlertTriangle className="w-12 h-12 text-nexus-accent mb-4" />
        <p className="text-lg mb-2">Failed to load earthquake data</p>
        <button onClick={refetch} className="btn-secondary">Retry</button>
      </div>
    )
  }

  const toggleExpand = (id: string) => {
    setExpandedId(prev => prev === id ? null : id)
  }

  return (
    <div className="space-y-6 animate-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-nexus-text tracking-tight">Earthquake Monitor</h1>
          <p className="text-nexus-muted mt-1">Real-time seismic activity — Nepal region &amp; worldwide</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={refetch} className="btn-secondary" aria-label="Refresh">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filters */}
      <Card variant="glass" className="p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-nexus-muted" />
            <span className="text-sm font-medium text-nexus-text">Filters:</span>
          </div>

          <SelectDropdown
            value={magFilter}
            placeholder="Magnitude"
            options={MAGNITUDE_FILTERS}
            onChange={setMagFilter}
            className="w-auto min-w-[150px]"
          />

          <SelectDropdown
            value={timeFilter}
            placeholder="Time Range"
            options={TIME_FILTERS}
            onChange={setTimeFilter}
            className="w-auto min-w-[150px]"
          />

          <div className="flex-1" />

          <div className="flex items-center gap-4 text-sm text-nexus-muted">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              {nepalCount} Nepal
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-nexus-primary" />
              {worldCount} World
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-nexus-secondary" />
              {filteredQuakes.length} Total
            </span>
          </div>
        </div>
      </Card>

      {/* Magnitude Distribution Chart */}
      <Card variant="glass">
        <div className="p-4 border-b border-nexus-border/30">
          <h2 className="text-lg font-semibold text-nexus-text">Magnitude Distribution</h2>
        </div>
        <HorizontalBarChart
          data={magDistribution}
          maxBars={8}
          height={280}
        />
      </Card>

      {/* Earthquake List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-nexus-text">
            Recent Events ({filteredQuakes.length})
          </h2>
          <span className="text-sm text-nexus-muted">Click to expand details</span>
        </div>

        {filteredQuakes.length === 0 ? (
          <Card variant="glass" className="text-center py-12">
            <Activity className="w-12 h-12 mx-auto mb-4 text-nexus-border" />
            <p className="text-nexus-muted">No earthquakes match current filters</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredQuakes.slice(0, 20).map((quake) => {
              const { mag, place, time, felt, alert, tsunami, code, detail, types } = quake
              const [lon, lat, depth] = quake.geometry.coordinates
              const isNepal = isInNepalRegion(quake)
              const isExpanded = expandedId === quake.id

              return (
                <Card
                  key={quake.id}
                  variant="glass"
                  className={`p-4 transition-all ${isExpanded ? 'bg-nexus-primary/5' : ''}`}
                  onClick={() => toggleExpand(quake.id)}
                >
                  <div className="flex items-start gap-4">
                    {/* Magnitude Badge */}
                    <div className={`flex flex-col items-center ${getMagnitudeBg(mag)} rounded-lg px-4 py-3 min-w-[70px]`}>
                      <span className={`text-2xl font-bold ${getMagnitudeColor(mag)}`}>{mag}</span>
                      <span className="text-xs text-nexus-muted">M</span>
                    </div>

                    {/* Main Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="font-semibold text-nexus-text truncate">{place}</h3>
                        <Badge variant="outline" size="sm">{formatRelativeTime(time)}</Badge>
                        {isNepal && (
                          <Badge variant="success" size="sm" dot>Nepal Region</Badge>
                        )}
                        {alert && (
                          <Badge variant="warning" size="sm" dot>Alert: {alert}</Badge>
                        )}
                        {tsunami && (
                          <Badge variant="danger" size="sm" dot>Tsunami Risk</Badge>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-nexus-muted">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {lat.toFixed(3)}°N, {Math.abs(lon).toFixed(3)}°{lon >= 0 ? 'E' : 'W'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Activity className="w-3.5 h-3.5" />
                          Depth: {depth} km
                        </span>
                        {felt !== null && felt > 0 && (
                          <span className="flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            {felt} reports felt
                          </span>
                        )}
                        <span className="flex items-center gap-1 font-mono">
                          Code: {code}
                        </span>
                      </div>
                    </div>

                    {/* Expand Icon */}
                    <div className="flex-shrink-0 text-nexus-muted">
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-nexus-border/30 space-y-3 animate-in">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-nexus-muted">Event Type</p>
                          <p className="font-medium capitalize">{quake.type}</p>
                        </div>
                        <div>
                          <p className="text-nexus-muted">Magnitude Type</p>
                          <p className="font-medium">{quake.magType.toUpperCase()}</p>
                        </div>
                        <div>
                          <p className="text-nexus-muted">Status</p>
                          <p className="font-medium capitalize">{quake.status}</p>
                        </div>
                        <div>
                          <p className="text-nexus-muted">Network</p>
                          <p className="font-medium">{quake.net.toUpperCase()}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <span className="px-2 py-1 text-xs bg-nexus-bg border border-nexus-border rounded">
                          {types?.split(',').join(', ') || 'N/A'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={quake.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary text-sm"
                        >
                          View on USGS
                        </a>
                        <a
                          href={quake.detail}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary text-sm"
                        >
                          Detail JSON
                        </a>
                      </div>
                    </div>
                  )}
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
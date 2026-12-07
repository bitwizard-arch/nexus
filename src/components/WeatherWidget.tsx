import { useCurrentWeather } from '../hooks/useWeather'
import { getWeatherDescription, formatTime } from '../services/weatherService'
import { CloudSun, Droplets, Wind, RefreshCw, AlertCircle } from 'lucide-react'

interface WeatherWidgetProps {
  cityKey?: string
  compact?: boolean
}

export default function WeatherWidget({ cityKey = 'kathmandu', compact = false }: WeatherWidgetProps) {
  const { data, loading, error, refetch } = useCurrentWeather(cityKey)

  if (loading) {
    return (
      <div className="stat-card animate-in">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-nexus-text">Weather</h3>
          <div className="w-5 h-5 border-2 border-nexus-primary/50 border-t-nexus-primary rounded-full animate-spin" />
        </div>
        <div className="space-y-3">
          <div className="h-4 bg-nexus-border/30 rounded w-3/4 animate-pulse" />
          <div className="h-4 bg-nexus-border/30 rounded w-1/2 animate-pulse" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="stat-card animate-in">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-nexus-text">Weather</h3>
          <button onClick={refetch} className="p-1 hover:bg-nexus-border/30 rounded" aria-label="Retry">
            <RefreshCw className="w-4 h-4 text-nexus-muted" />
          </button>
        </div>
        <div className="flex items-center gap-3 text-nexus-muted">
          <AlertCircle className="w-5 h-5 text-nexus-accent flex-shrink-0" />
          <span className="text-sm">Failed to load</span>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="stat-card animate-in">
        <div className="text-center text-nexus-muted py-8">No data available</div>
      </div>
    )
  }

  const { description, icon } = getWeatherDescription(data.weathercode)
  const temp = Math.round(data.temperature)
  const windSpeed = Math.round(data.windspeed)
  const time = formatTime(data.time)

  if (compact) {
    return (
      <div className="stat-card animate-in">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{icon}</span>
            <div>
              <p className="font-semibold text-nexus-text">{temp}°C</p>
              <p className="text-xs text-nexus-muted">{description}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-nexus-muted">Updated</p>
            <p className="font-mono text-sm text-nexus-text">{time}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="stat-card animate-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-nexus-text">Current Weather</h3>
        <button onClick={refetch} className="p-1 hover:bg-nexus-border/30 rounded transition-colors" aria-label="Refresh weather">
          <RefreshCw className="w-4 h-4 text-nexus-muted" />
        </button>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <span className="text-5xl">{icon}</span>
        <div>
          <p className="text-4xl font-bold text-nexus-text tabular-nums">{temp}°C</p>
          <p className="text-nexus-muted capitalize">{description}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-nexus-border/30">
        <div className="flex items-center gap-3">
          <Droplets className="w-5 h-5 text-nexus-primary" />
          <div>
            <p className="data-label">Humidity</p>
            <p className="data-value">--%</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Wind className="w-5 h-5 text-nexus-primary" />
          <div>
            <p className="data-label">Wind</p>
            <p className="data-value">{windSpeed} km/h</p>
          </div>
        </div>
      </div>

      <p className="text-xs text-nexus-muted text-right mt-3">
        Updated {time} NPT • Source: Open-Meteo
      </p>
    </div>
  )
}
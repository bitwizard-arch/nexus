import { useState, useMemo } from 'react'
import { CloudSun, RefreshCw, AlertCircle } from 'lucide-react'
import { useWeather } from '../../hooks/useWeather'
import { 
  Card, 
  Select, 
  Badge, 
  LineChart, 
  WeatherCardSkeleton 
} from '../../components'
import { NEPAL_CITIES, formatTime, formatDate, getWeatherDescription } from '../../services/weatherService'

export default function Weather() {
  const [cityKey, setCityKey] = useState('kathmandu')
  const { current, hourly, daily, loading, error, refetch, setCity } = useWeather(cityKey)

  const handleCityChange = (val: string) => {
    setCityKey(val)
    setCity(val)
  }

  // Transform hourly data for Recharts
  const chartData = useMemo(() => {
    if (!hourly) return []
    return hourly.time.map((time, i) => ({
      time: formatTime(time),
      temp: hourly.temperature_2m[i],
      precip: hourly.precipitation_probability[i],
    }))
  }, [hourly])

  if (loading) {
    return (
      <div className="space-y-6 animate-in">
        <WeatherCardSkeleton />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-64 bg-nexus-border/30 rounded-xl animate-pulse" />
          <div className="h-64 bg-nexus-border/30 rounded-xl animate-pulse" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-nexus-muted">
        <AlertCircle className="w-12 h-12 text-nexus-accent mb-4" />
        <p className="text-lg">Failed to load weather data</p>
        <button onClick={refetch} className="mt-4 btn-secondary">Retry</button>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-nexus-text tracking-tight">Weather Intelligence</h1>
          <p className="text-nexus-muted mt-1">Detailed forecasts for {current?.temperature}°C in {NEPAL_CITIES[cityKey]?.name}</p>
        </div>
        <div className="w-full sm:w-64">
          <Select
            value={cityKey}
            onChange={(e) => handleCityChange(e.target.value)}
            options={Object.keys(NEPAL_CITIES).map(key => ({
              value: key,
              label: NEPAL_CITIES[key].name
            }))}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          {current && <div className="stat-card">
              <h2 className="text-xl font-bold mb-4">Current Conditions</h2>
              <div className="text-6xl mb-2">{getWeatherDescription(current.weathercode).icon}</div>
              <p className="text-4xl font-bold">{current.temperature}°C</p>
              <p className="text-nexus-muted">{getWeatherDescription(current.weathercode).description}</p>
          </div>}
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4">48-Hour Temperature Trend</h2>
          <LineChart
            data={chartData}
            xKey="time"
            series={[{ dataKey: 'temp', name: 'Temperature (°C)', color: 'var(--nexus-primary)' }]}
            xAxisLabel="Time"
            yAxisLabel="Temp (°C)"
          />
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">7-Day Forecast</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {daily?.time.map((date, i) => (
            <Card key={date} variant="glass" className="text-center">
              <p className="text-xs text-nexus-muted">{formatDate(date)}</p>
              <div className="text-3xl my-2">{getWeatherDescription(daily.weathercode[i]).icon}</div>
              <p className="font-bold">{daily.temperature_2m_max[i]}°C</p>
              <p className="text-sm text-nexus-muted">{daily.temperature_2m_min[i]}°C</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
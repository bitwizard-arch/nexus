import { useState, useEffect, useCallback } from 'react'
import {
  fetchCurrentWeather,
  fetchHourlyForecast,
  fetchDailyForecast,
  fetchFullWeather,
  NEPAL_CITIES,
  type CityCoordinates,
  type CurrentWeather,
  type HourlyForecast,
  type DailyForecast,
  type WeatherResponse,
} from '../services/weatherService'

interface UseWeatherResult {
  // Data
  current: CurrentWeather | null
  hourly: HourlyForecast | null
  daily: DailyForecast | null
  city: CityCoordinates
  // State
  loading: boolean
  error: string | null
  // Actions
  refetch: () => Promise<void>
  setCity: (cityKey: string) => void
}

export function useWeather(initialCity: string = 'kathmandu'): UseWeatherResult {
  const [cityKey, setCityKey] = useState(initialCity.toLowerCase())
  const [current, setCurrent] = useState<CurrentWeather | null>(null)
  const [hourly, setHourly] = useState<HourlyForecast | null>(null)
  const [daily, setDaily] = useState<DailyForecast | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const city = NEPAL_CITIES[cityKey] || NEPAL_CITIES.kathmandu

  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [currentData, hourlyData, dailyData] = await Promise.all([
        fetchCurrentWeather(cityKey),
        fetchHourlyForecast(cityKey, 48),
        fetchDailyForecast(cityKey, 7),
      ])
      setCurrent(currentData)
      setHourly(hourlyData)
      setDaily(dailyData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data')
    } finally {
      setLoading(false)
    }
  }, [cityKey])

  // Initial fetch + refetch when city changes
  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  const setCity = (newCityKey: string) => {
    setCityKey(newCityKey.toLowerCase())
  }

  const refetch = async () => {
    await fetchAll()
  }

  return {
    current,
    hourly,
    daily,
    city,
    loading,
    error,
    refetch,
    setCity,
  }
}

// Specialized hook for just current weather (lighter weight)
export function useCurrentWeather(cityKey: string = 'kathmandu') {
  const [data, setData] = useState<CurrentWeather | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchCurrentWeather(cityKey)
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch current weather')
    } finally {
      setLoading(false)
    }
  }, [cityKey])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { data, loading, error, refetch: fetchData }
}

// Specialized hook for forecasts
export function useForecast(cityKey: string = 'kathmandu') {
  const [hourly, setHourly] = useState<HourlyForecast | null>(null)
  const [daily, setDaily] = useState<DailyForecast | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [hourlyData, dailyData] = await Promise.all([
        fetchHourlyForecast(cityKey, 48),
        fetchDailyForecast(cityKey, 7),
      ])
      setHourly(hourlyData)
      setDaily(dailyData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch forecast')
    } finally {
      setLoading(false)
    }
  }, [cityKey])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { hourly, daily, loading, error, refetch: fetchData }
}
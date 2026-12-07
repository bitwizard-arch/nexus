import { useState, useEffect, useCallback } from 'react'
import {
  fetchEarthquakes,
  fetchRecentEarthquakes,
  fetchSignificantEarthquakes,
  type EarthquakeEvent,
  type EarthquakeQueryParams,
} from '../services/earthquakeService'

interface UseEarthquakeResult {
  earthquakes: EarthquakeEvent[]
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
  setFilters: (filters: EarthquakeQueryParams) => void
  filters: EarthquakeQueryParams
}

export function useEarthquake(initialFilters: EarthquakeQueryParams = {}): UseEarthquakeResult {
  const [earthquakes, setEarthquakes] = useState<EarthquakeEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFiltersState] = useState<EarthquakeQueryParams>(initialFilters)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchEarthquakes(filters)
      setEarthquakes(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch earthquake data')
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const setFilters = (newFilters: EarthquakeQueryParams) => {
    setFiltersState(prev => ({ ...prev, ...newFilters }))
  }

  const refetch = async () => {
    await fetchData()
  }

  return {
    earthquakes,
    loading,
    error,
    refetch,
    setFilters,
    filters,
  }
}

// Specialized hook for recent earthquakes (no filters needed)
export function useRecentEarthquakes(limit: number = 50) {
  const [earthquakes, setEarthquakes] = useState<EarthquakeEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchRecentEarthquakes(limit)
      setEarthquakes(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch recent earthquakes')
    } finally {
      setLoading(false)
    }
  }, [limit])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { earthquakes, loading, error, refetch: fetchData }
}
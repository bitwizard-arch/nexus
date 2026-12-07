/**
 * USGS Earthquake Hazards Program API Service
 * Free, no API key required, public domain data
 * Documentation: https://earthquake.usgs.gov/fdsnws/event/1/
 */

export interface EarthquakeEvent {
  id: string
  mag: number
  place: string
  time: number
  updated: number
  tz: number | null
  url: string
  detail: string
  felt: number | null
  cdi: number | null
  mmi: number | null
  alert: string | null
  status: string
  tsunami: number
  sig: number
  net: string
  code: string
  ids: string
  sources: string
  types: string
  nst: number | null
  dmin: number | null
  rms: number
  gap: number | null
  magType: string
  type: string
  title: string
  geometry: {
    type: 'Point'
    coordinates: [number, number, number] // [longitude, latitude, depth]
  }
}

interface USGSFeature {
  type: 'Feature'
  properties: {
    mag: number
    place: string
    time: number
    updated: number
    tz: number | null
    url: string
    detail: string
    felt: number | null
    cdi: number | null
    mmi: number | null
    alert: string | null
    status: string
    tsunami: number
    sig: number
    net: string
    code: string
    ids: string
    sources: string
    types: string
    nst: number | null
    dmin: number | null
    rms: number
    gap: number | null
    magType: string
    type: string
    title: string
  }
  geometry: {
    type: 'Point'
    coordinates: [number, number, number]
  }
  id: string
}

interface USGSResponse {
  type: 'FeatureCollection'
  metadata: {
    generated: number
    url: string
    title: string
    status: number
    api: string
    count: number
  }
  features: USGSFeature[]
  bbox: number[]
}

// Nepal region bounding box
export const NEPAL_BBOX = {
  minlatitude: 26.0,
  maxlatitude: 31.0,
  minlongitude: 80.0,
  maxlongitude: 89.0,
}

export interface EarthquakeQueryParams {
  starttime?: string // ISO date
  endtime?: string
  minmagnitude?: number
  maxmagnitude?: number
  minlatitude?: number
  maxlatitude?: number
  minlongitude?: number
  maxlongitude?: number
  limit?: number
  orderby?: 'time' | 'magnitude'
}

const BASE_URL = 'https://earthquake.usgs.gov/fdsnws/event/1/query'

function buildUrl(params: EarthquakeQueryParams): string {
  const searchParams = new URLSearchParams({
    format: 'geojson',
    orderby: params.orderby || 'time',
    limit: (params.limit || 100).toString(),
    ...(params.starttime && { starttime: params.starttime }),
    ...(params.endtime && { endtime: params.endtime }),
    ...(params.minmagnitude !== undefined && { minmagnitude: params.minmagnitude.toString() }),
    ...(params.maxmagnitude !== undefined && { maxmagnitude: params.maxmagnitude.toString() }),
    // Nepal region bounds
    minlatitude: (params.minlatitude ?? NEPAL_BBOX.minlatitude).toString(),
    maxlatitude: (params.maxlatitude ?? NEPAL_BBOX.maxlatitude).toString(),
    minlongitude: (params.minlongitude ?? NEPAL_BBOX.minlongitude).toString(),
    maxlongitude: (params.maxlongitude ?? NEPAL_BBOX.maxlongitude).toString(),
  })
  return `${BASE_URL}?${searchParams.toString()}`
}

function transformFeature(feature: USGSFeature): EarthquakeEvent {
  return {
    id: feature.id,
    mag: feature.properties.mag,
    place: feature.properties.place,
    time: feature.properties.time,
    updated: feature.properties.updated,
    tz: feature.properties.tz,
    url: feature.properties.url,
    detail: feature.properties.detail,
    felt: feature.properties.felt,
    cdi: feature.properties.cdi,
    mmi: feature.properties.mmi,
    alert: feature.properties.alert,
    status: feature.properties.status,
    tsunami: feature.properties.tsunami,
    sig: feature.properties.sig,
    net: feature.properties.net,
    code: feature.properties.code,
    ids: feature.properties.ids,
    sources: feature.properties.sources,
    types: feature.properties.types,
    nst: feature.properties.nst,
    dmin: feature.properties.dmin,
    rms: feature.properties.rms,
    gap: feature.properties.gap,
    magType: feature.properties.magType,
    type: feature.properties.type,
    title: feature.properties.title,
    geometry: feature.geometry,
  }
}

export async function fetchEarthquakes(params: EarthquakeQueryParams = {}): Promise<EarthquakeEvent[]> {
  const url = buildUrl(params)
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`USGS API error: ${response.status}`)
  }

  const data = await response.json() as { features: any[] }
  return data.features.map(transformFeature)
}

export async function fetchRecentEarthquakes(limit: number = 50): Promise<EarthquakeEvent[]> {
  return fetchEarthquakes({ limit, orderby: 'time' })
}

export async function fetchSignificantEarthquakes(minMag: number = 4.5, limit: number = 20): Promise<EarthquakeEvent[]> {
  return fetchEarthquakes({ minmagnitude: minMag, limit, orderby: 'magnitude' })
}

export function getMagnitudeColor(magnitude: number): string {
  if (magnitude >= 7) return 'text-red-500'
  if (magnitude >= 6) return 'text-orange-500'
  if (magnitude >= 5) return 'text-yellow-500'
  if (magnitude >= 4) return 'text-amber-500'
  return 'text-green-500'
}

export function getMagnitudeBg(magnitude: number): string {
  if (magnitude >= 7) return 'bg-red-500/20 border-red-500/30'
  if (magnitude >= 6) return 'bg-orange-500/20 border-orange-500/30'
  if (magnitude >= 5) return 'bg-yellow-500/20 border-yellow-500/30'
  if (magnitude >= 4) return 'bg-amber-500/20 border-amber-500/30'
  return 'bg-green-500/20 border-green-500/30'
}

export function formatEarthquakeTime(time: number): string {
  const date = new Date(time)
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kathmandu',
  })
}

export function formatRelativeTime(time: number): string {
  const diff = Date.now() - time
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}

export function isInNepalRegion(event: EarthquakeEvent): boolean {
  const [lon, lat] = event.geometry.coordinates
  return (
    lat >= 26.0 &&
    lat <= 31.0 &&
    lon >= 80.0 &&
    lon <= 89.0
  )
}

export interface EarthquakeQueryParams {
  starttime?: string // ISO date
  endtime?: string
  minmagnitude?: number
  maxmagnitude?: number
  minlatitude?: number
  maxlatitude?: number
  minlongitude?: number
  maxlongitude?: number
  limit?: number
  orderby?: 'time' | 'magnitude'
}
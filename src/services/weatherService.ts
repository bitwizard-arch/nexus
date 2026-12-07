/**
 * Open-Meteo Weather Service
 * Free, no API key required, non-commercial use
 * Documentation: https://open-meteo.com/en/docs
 */

// Nepal major cities with coordinates
export interface CityCoordinates {
  name: string
  lat: number
  lon: number
  timezone: string
}

export const NEPAL_CITIES: Record<string, CityCoordinates> = {
  kathmandu: { name: 'Kathmandu', lat: 27.7172, lon: 85.3240, timezone: 'Asia/Kathmandu' },
  pokhara: { name: 'Pokhara', lat: 28.2096, lon: 83.9856, timezone: 'Asia/Kathmandu' },
  biratnagar: { name: 'Biratnagar', lat: 26.4525, lon: 87.2718, timezone: 'Asia/Kathmandu' },
  lalitpur: { name: 'Lalitpur', lat: 27.6675, lon: 85.3208, timezone: 'Asia/Kathmandu' },
  bharatpur: { name: 'Bharatpur', lat: 27.6819, lon: 84.4287, timezone: 'Asia/Kathmandu' },
  birgunj: { name: 'Birgunj', lat: 27.0000, lon: 84.8667, timezone: 'Asia/Kathmandu' },
  dharan: { name: 'Dharan', lat: 26.8100, lon: 87.2800, timezone: 'Asia/Kathmandu' },
  butwal: { name: 'Butwal', lat: 27.6900, lon: 83.4500, timezone: 'Asia/Kathmandu' },
}

export interface CurrentWeather {
  temperature: number
  windspeed: number
  winddirection: number
  weathercode: number
  time: string
}

export interface HourlyForecast {
  time: string[]
  temperature_2m: number[]
  relative_humidity_2m: number[]
  precipitation_probability: number[]
  precipitation: number[]
  windspeed_10m: number[]
  weathercode: number[]
}

export interface DailyForecast {
  time: string[]
  weathercode: number[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
  precipitation_sum: number[]
  precipitation_probability_max: number[]
  windspeed_10m_max: number[]
}

export interface WeatherResponse {
  current_weather: CurrentWeather
  hourly: HourlyForecast
  daily: DailyForecast
  timezone: string
  generationtime_ms: number
}

// Weather code to human-readable description (WMO codes)
export const WEATHER_CODES: Record<number, { description: string; icon: string }> = {
  0: { description: 'Clear sky', icon: '☀️' },
  1: { description: 'Mainly clear', icon: '🌤️' },
  2: { description: 'Partly cloudy', icon: '⛅' },
  3: { description: 'Overcast', icon: '☁️' },
  45: { description: 'Fog', icon: '🌫️' },
  48: { description: 'Depositing rime fog', icon: '🌫️' },
  51: { description: 'Light drizzle', icon: '🌦️' },
  53: { description: 'Moderate drizzle', icon: '🌦️' },
  55: { description: 'Dense drizzle', icon: '🌧️' },
  56: { description: 'Light freezing drizzle', icon: '🌧️' },
  57: { description: 'Dense freezing drizzle', icon: '🌧️' },
  61: { description: 'Slight rain', icon: '🌦️' },
  63: { description: 'Moderate rain', icon: '🌧️' },
  65: { description: 'Heavy rain', icon: '🌧️' },
  66: { description: 'Light freezing rain', icon: '🌧️' },
  67: { description: 'Heavy freezing rain', icon: '🌧️' },
  71: { description: 'Slight snow fall', icon: '🌨️' },
  73: { description: 'Moderate snow fall', icon: '🌨️' },
  75: { description: 'Heavy snow fall', icon: '🌨️' },
  77: { description: 'Snow grains', icon: '🌨️' },
  80: { description: 'Slight rain showers', icon: '🌦️' },
  81: { description: 'Moderate rain showers', icon: '🌧️' },
  82: { description: 'Violent rain showers', icon: '🌧️' },
  85: { description: 'Slight snow showers', icon: '🌨️' },
  86: { description: 'Heavy snow showers', icon: '🌨️' },
  95: { description: 'Thunderstorm', icon: '⛈️' },
  96: { description: 'Thunderstorm with slight hail', icon: '⛈️' },
  99: { description: 'Thunderstorm with heavy hail', icon: '⛈️' },
}

const BASE_URL = 'https://api.open-meteo.com/v1/forecast'

function buildUrl(city: CityCoordinates, params: Record<string, string>): string {
  const searchParams = new URLSearchParams({
    latitude: city.lat.toString(),
    longitude: city.lon.toString(),
    timezone: city.timezone,
    ...params,
  })
  return `${BASE_URL}?${searchParams.toString()}`
}

export async function fetchCurrentWeather(cityKey: string): Promise<CurrentWeather> {
  const city = NEPAL_CITIES[cityKey.toLowerCase()] || NEPAL_CITIES.kathmandu
  const url = buildUrl(city, {
    current_weather: 'true',
  })

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`)
  }

  const data = await response.json()
  return data.current_weather
}

export async function fetchHourlyForecast(cityKey: string, hours: number = 48): Promise<HourlyForecast> {
  const city = NEPAL_CITIES[cityKey.toLowerCase()] || NEPAL_CITIES.kathmandu
  const url = buildUrl(city, {
    hourly: 'temperature_2m,relative_humidity_2m,precipitation_probability,precipitation,windspeed_10m,weathercode',
    forecast_hours: hours.toString(),
  })

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`)
  }

  const data = await response.json()
  return data.hourly
}

export async function fetchDailyForecast(cityKey: string, days: number = 7): Promise<DailyForecast> {
  const city = NEPAL_CITIES[cityKey.toLowerCase()] || NEPAL_CITIES.kathmandu
  const url = buildUrl(city, {
    daily: 'weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,windspeed_10m_max',
    forecast_days: days.toString(),
  })

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`)
  }

  const data = await response.json()
  return data.daily
}

export async function fetchFullWeather(cityKey: string): Promise<WeatherResponse> {
  const city = NEPAL_CITIES[cityKey.toLowerCase()] || NEPAL_CITIES.kathmandu
  const url = buildUrl(city, {
    current_weather: 'true',
    hourly: 'temperature_2m,relative_humidity_2m,precipitation_probability,precipitation,windspeed_10m,weathercode',
    daily: 'weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,windspeed_10m_max',
    forecast_hours: '48',
    forecast_days: '7',
  })

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`)
  }

  return response.json()
}

export function getWeatherDescription(code: number): { description: string; icon: string } {
  return WEATHER_CODES[code] || { description: 'Unknown', icon: '❓' }
}

export function formatTime(timeString: string, timezone: string = 'Asia/Kathmandu'): string {
  const date = new Date(timeString)
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: timezone,
  })
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}
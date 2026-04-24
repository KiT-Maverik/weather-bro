import type {
  ForecastResponse,
  GeocodingResult,
  GeocodingResponse,
} from '../../types/weather'

export async function fetchCityLocation(
  submittedCity: string,
  signal: AbortSignal,
) {
  const geocodeUrl = new URL('https://geocoding-api.open-meteo.com/v1/search')
  geocodeUrl.searchParams.set('name', submittedCity)
  geocodeUrl.searchParams.set('count', '1')
  geocodeUrl.searchParams.set('language', 'en')
  geocodeUrl.searchParams.set('format', 'json')

  const geocodingResponse = await fetch(geocodeUrl, { signal })

  if (!geocodingResponse.ok) {
    throw new Error('Unable to resolve the requested city.')
  }

  const geocodingData = (await geocodingResponse.json()) as GeocodingResponse
  const location = geocodingData.results?.[0]

  if (!location) {
    throw new Error('No forecast found for that city.')
  }

  return location
}

export async function fetchWeatherForecast(
  location: GeocodingResult,
  signal: AbortSignal,
) {
  const forecastUrl = new URL('https://api.open-meteo.com/v1/forecast')
  forecastUrl.searchParams.set('latitude', String(location.latitude))
  forecastUrl.searchParams.set('longitude', String(location.longitude))
  forecastUrl.searchParams.set(
    'current',
    'temperature_2m,weather_code,wind_speed_10m',
  )
  forecastUrl.searchParams.set(
    'daily',
    'temperature_2m_min,temperature_2m_max',
  )
  forecastUrl.searchParams.set('timezone', location.timezone ?? 'auto')
  forecastUrl.searchParams.set('forecast_days', '1')

  const forecastResponse = await fetch(forecastUrl, { signal })

  if (!forecastResponse.ok) {
    throw new Error('Unable to load the forecast right now.')
  }

  return (await forecastResponse.json()) as ForecastResponse
}

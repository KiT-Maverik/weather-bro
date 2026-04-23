import { useEffect, useState } from 'react'
import type {
  ForecastResponse,
  GeocodingResponse,
  WeatherReport,
  WeatherStatus,
} from '../types/weather'
import { buildCityLabel, getWeatherDescription } from '../utils/weather'

type UseWeatherForecastResult = {
  weatherReport: WeatherReport | null
  status: WeatherStatus
  errorMessage: string
}

function useWeatherForecast(submittedCity: string): UseWeatherForecastResult {
  const [weatherReport, setWeatherReport] = useState<WeatherReport | null>(null)
  const [status, setStatus] = useState<WeatherStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (!submittedCity) {
      setWeatherReport(null)
      setStatus('idle')
      setErrorMessage('')
      return
    }

    const abortController = new AbortController()

    async function loadWeather() {
      setStatus('loading')
      setErrorMessage('')

      try {
        const geocodeUrl = new URL('https://geocoding-api.open-meteo.com/v1/search')
        geocodeUrl.searchParams.set('name', submittedCity)
        geocodeUrl.searchParams.set('count', '1')
        geocodeUrl.searchParams.set('language', 'en')
        geocodeUrl.searchParams.set('format', 'json')

        const geocodingResponse = await fetch(geocodeUrl, {
          signal: abortController.signal,
        })

        if (!geocodingResponse.ok) {
          throw new Error('Unable to resolve the requested city.')
        }

        const geocodingData =
          (await geocodingResponse.json()) as GeocodingResponse
        const location = geocodingData.results?.[0]

        if (!location) {
          throw new Error('No forecast found for that city.')
        }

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

        const forecastResponse = await fetch(forecastUrl, {
          signal: abortController.signal,
        })

        if (!forecastResponse.ok) {
          throw new Error('Unable to load the forecast right now.')
        }

        const forecastData = (await forecastResponse.json()) as ForecastResponse

        if (
          !forecastData.current ||
          !forecastData.current_units ||
          !forecastData.daily ||
          !forecastData.daily_units
        ) {
          throw new Error('The weather response is incomplete.')
        }

        setWeatherReport({
          cityLabel: buildCityLabel(location),
          currentTemperature: forecastData.current.temperature_2m,
          temperatureUnit: forecastData.current_units.temperature_2m,
          description: getWeatherDescription(forecastData.current.weather_code),
          minTemperature: forecastData.daily.temperature_2m_min[0],
          maxTemperature: forecastData.daily.temperature_2m_max[0],
          windSpeed: forecastData.current.wind_speed_10m,
          windSpeedUnit: forecastData.current_units.wind_speed_10m,
        })
        setStatus('success')
      } catch (error) {
        if (abortController.signal.aborted) {
          return
        }

        setWeatherReport(null)
        setStatus('error')
        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'Something went wrong while loading the forecast.',
        )
      }
    }

    void loadWeather()

    return () => {
      abortController.abort()
    }
  }, [submittedCity])

  return {
    weatherReport,
    status,
    errorMessage,
  }
}

export default useWeatherForecast

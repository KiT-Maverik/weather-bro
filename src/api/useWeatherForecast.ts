import { useEffect, useState } from 'react'
import { fetchCityLocation, fetchWeatherForecast } from './weather/weather.client'
import { mapWeatherReport } from './weather/weather.mapper'
import type { WeatherReport, WeatherStatus } from '../types/weather'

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
        const location = await fetchCityLocation(
          submittedCity,
          abortController.signal,
        )
        const forecastData = await fetchWeatherForecast(
          location,
          abortController.signal,
        )

        setWeatherReport(mapWeatherReport(location, forecastData))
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

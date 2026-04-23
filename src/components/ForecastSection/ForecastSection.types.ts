import type { WeatherReport, WeatherStatus } from '../../types/weather'

export type ForecastSectionProps = {
  status: WeatherStatus
  submittedCity: string
  weatherReport: WeatherReport | null
  errorMessage: string
}

export type ForecastGridProps = {
  weatherReport: WeatherReport
}

export type ForecastLoadingStateProps = {
  submittedCity: string
}

export type ForecastErrorStateProps = {
  errorMessage: string
}

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ForecastSection from './ForecastSection'

const weatherReport = {
  cityLabel: 'Kyiv, Kyiv City, Ukraine',
  currentTemperature: 21.4,
  temperatureUnit: '°C',
  description: 'Sunny',
  minTemperature: 12.2,
  maxTemperature: 24.8,
  windSpeed: 17.1,
  windSpeedUnit: 'km/h',
}

describe('ForecastSection', () => {
  it('renders the fallback summary when no city is submitted', () => {
    render(
      <ForecastSection
        status="idle"
        submittedCity=""
        weatherReport={null}
        errorMessage=""
      />,
    )

    expect(screen.getByText('Forecast')).toBeInTheDocument()
    expect(screen.getByText(/no city submitted yet/i)).toBeInTheDocument()
  })

  it('renders loading content when status is loading', () => {
    render(
      <ForecastSection
        status="loading"
        submittedCity="Kyiv"
        weatherReport={null}
        errorMessage=""
      />,
    )

    expect(screen.getByText(/loading forecast/i)).toBeInTheDocument()
  })

  it('renders forecast grid when status is success', () => {
    render(
      <ForecastSection
        status="success"
        submittedCity="Kyiv"
        weatherReport={weatherReport}
        errorMessage=""
      />,
    )

    expect(
      screen.getAllByText('Kyiv, Kyiv City, Ukraine'),
    ).toHaveLength(2)
    expect(screen.getByText('Sunny')).toBeInTheDocument()
  })
})

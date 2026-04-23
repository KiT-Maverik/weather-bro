import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ForecastGrid from './ForecastGrid'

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

describe('ForecastGrid', () => {
  it('renders forecast cards using rounded values', () => {
    render(<ForecastGrid weatherReport={weatherReport} />)

    expect(screen.getByText('Kyiv, Kyiv City, Ukraine')).toBeInTheDocument()
    expect(screen.getByText('Sunny')).toBeInTheDocument()
    expect(screen.getByText(/21/i)).toBeInTheDocument()
    expect(screen.getByText(/12°C/i)).toBeInTheDocument()
    expect(screen.getByText(/25°C/i)).toBeInTheDocument()
    expect(screen.getByText(/17km\/h/i)).toBeInTheDocument()
  })
})

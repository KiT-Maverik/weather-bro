import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ForecastLoadingState from './ForecastLoadingState'

describe('ForecastLoadingState', () => {
  it('renders the loading message for the submitted city', () => {
    render(<ForecastLoadingState submittedCity="Kyiv" />)

    expect(screen.getByText(/loading forecast/i)).toBeInTheDocument()
    expect(
      screen.getByText(/checking the latest weather data for kyiv/i),
    ).toBeInTheDocument()
  })
})

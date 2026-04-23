import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ForecastIdleState from './ForecastIdleState'

describe('ForecastIdleState', () => {
  it('renders the idle guidance text', () => {
    render(<ForecastIdleState />)

    expect(screen.getByText(/search for a city/i)).toBeInTheDocument()
    expect(
      screen.getByText(/enter a city name above to see the current temperature/i),
    ).toBeInTheDocument()
  })
})

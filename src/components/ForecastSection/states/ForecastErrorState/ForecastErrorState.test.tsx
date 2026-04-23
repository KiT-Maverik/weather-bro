import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ForecastErrorState from './ForecastErrorState'

describe('ForecastErrorState', () => {
  it('renders the error message', () => {
    render(<ForecastErrorState errorMessage="Network failed" />)

    expect(screen.getByText(/forecast unavailable/i)).toBeInTheDocument()
    expect(screen.getByText('Network failed')).toBeInTheDocument()
  })
})

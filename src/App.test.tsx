import { act, fireEvent, render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { readSearchHistory } from './config/store'
import { createAppStore } from './config/store/store'

vi.mock('./api/useWeatherForecast', () => ({
  default: vi.fn(() => ({
    weatherReport: null,
    status: 'idle',
    errorMessage: '',
  })),
}))

describe('App history clearing', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
  })

  function renderAppWithHistory(searchHistory: string[]) {
    const store = createAppStore()

    store.dispatch(readSearchHistory(searchHistory))

    return render(
      <Provider store={store}>
        <App />
      </Provider>,
    )
  }

  it('restores cleared history when undo is clicked within 5 seconds', async () => {
    renderAppWithHistory(['Kyiv', 'Lviv'])

    fireEvent.click(screen.getByRole('tab', { name: /search history/i }))
    fireEvent.click(screen.getByRole('button', { name: /clear history/i }))

    expect(screen.getByRole('button', { name: /undo/i })).toBeInTheDocument()
    expect(screen.getByTestId('undo-progress-bar')).toBeInTheDocument()
    expect(screen.queryByText('Kyiv')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /undo/i }))

    expect(screen.getByText('Kyiv')).toBeInTheDocument()
    expect(screen.getByText('Lviv')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /undo/i })).not.toBeInTheDocument()
  })

  it('drops the undo option after 5 seconds', async () => {
    renderAppWithHistory(['Odesa'])

    fireEvent.click(screen.getByRole('tab', { name: /search history/i }))
    fireEvent.click(screen.getByRole('button', { name: /clear history/i }))

    expect(screen.getByRole('button', { name: /undo/i })).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(5000)
    })

    expect(screen.queryByRole('button', { name: /undo/i })).not.toBeInTheDocument()
  })
})

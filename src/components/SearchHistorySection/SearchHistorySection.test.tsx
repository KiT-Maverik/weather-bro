import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter, useLocation } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { readSearchHistory, scheduleClear } from '../../config/store'
import { createAppStore } from '../../config/store/store'
import SearchHistorySection from './SearchHistorySection'

function LocationProbe() {
  const location = useLocation()

  return <p data-testid="location-probe">{`${location.pathname}${location.search}`}</p>
}

function renderSearchHistorySection(
  options: {
    initialHistory?: string[]
    shouldScheduleClear?: boolean
    route?: string
  } = {},
) {
  const store = createAppStore()

  if (options.initialHistory) {
    store.dispatch(readSearchHistory(options.initialHistory))
  }

  if (options.shouldScheduleClear) {
    store.dispatch(scheduleClear())
  }

  return {
    store,
    user: userEvent.setup(),
    ...render(
      <MemoryRouter initialEntries={[options.route ?? '/history']}>
        <Provider store={store}>
          <SearchHistorySection />
          <LocationProbe />
        </Provider>
      </MemoryRouter>,
    ),
  }
}

describe('SearchHistorySection', () => {
  it('renders the empty state when history is empty', () => {
    renderSearchHistorySection()

    expect(screen.getByText(/no city history yet/i)).toBeInTheDocument()
    expect(
      screen.getByText(/your searched cities will appear here after you submit them/i),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /clear history/i })).toBeDisabled()
  })

  it('renders history list and handles actions', async () => {
    const { store, user } = renderSearchHistorySection({
      initialHistory: ['Kyiv', 'Lviv'],
    })

    expect(screen.getByText('Kyiv')).toBeInTheDocument()
    expect(screen.getByText('Lviv')).toBeInTheDocument()

    await user.click(screen.getAllByRole('button', { name: /view forecast/i })[0])
    expect(screen.getByTestId('location-probe')).toHaveTextContent('/?city=Kyiv')

    await user.click(
      screen.getByRole('button', { name: /delete lviv from search history/i }),
    )
    expect(store.getState().searchHistory.items).toEqual(['Kyiv'])

    await user.click(screen.getByRole('button', { name: /clear history/i }))
    expect(screen.getByRole('button', { name: /undo/i })).toBeInTheDocument()
  })

  it('renders undo controls when history can be restored', async () => {
    const { user } = renderSearchHistorySection({
      initialHistory: ['Kyiv'],
      shouldScheduleClear: true,
    })

    expect(screen.getByRole('button', { name: /undo/i })).toBeInTheDocument()
    expect(screen.getByTestId('undo-progress-bar')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /undo/i }))
    expect(screen.getByText('Kyiv')).toBeInTheDocument()
  })
})

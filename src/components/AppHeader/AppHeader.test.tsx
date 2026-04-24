import { fireEvent, render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter, useLocation } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { readSearchHistory } from '../../config/store'
import { createAppStore } from '../../config/store/store'
import AppHeader from './AppHeader'

function LocationProbe() {
  const location = useLocation()

  return <p data-testid="location-probe">{`${location.pathname}${location.search}`}</p>
}

function renderAppHeader(route = '/', searchHistory = ['Kyiv', 'Lviv']) {
  const store = createAppStore()
  store.dispatch(readSearchHistory(searchHistory))

  return {
    store,
    user: userEvent.setup(),
    ...render(
      <MemoryRouter initialEntries={[route]}>
        <Provider store={store}>
          <AppHeader />
          <LocationProbe />
        </Provider>
      </MemoryRouter>,
    ),
  }
}

describe('AppHeader', () => {
  it('disables submit when query is empty or whitespace only', () => {
    renderAppHeader()

    expect(
      screen.getByRole('button', { name: /get forecast/i }),
    ).toBeDisabled()
  })

  it('submits the typed city and navigates to the forecast URL', async () => {
    const { user } = renderAppHeader()

    await user.type(screen.getByRole('searchbox'), 'Kyiv')
    await user.click(screen.getByRole('button', { name: /get forecast/i }))

    expect(screen.getByTestId('location-probe')).toHaveTextContent('/?city=Kyiv')
  })

  it('renders the dropdown and handles history item actions', async () => {
    const { store, user } = renderAppHeader()

    await user.click(screen.getByRole('searchbox'))
    await user.click(
      screen.getByRole('button', {
        name: /delete lviv from remembered cities/i,
      }),
    )

    expect(store.getState().searchHistory.items).toEqual(['Kyiv'])

    await user.click(screen.getByRole('button', { name: 'Kyiv' }))
    expect(screen.getByTestId('location-probe')).toHaveTextContent('/?city=Kyiv')
  })

  it('shows the empty dropdown state when no visible matches remain', () => {
    renderAppHeader('/?city=Rome')

    fireEvent.focus(screen.getByRole('searchbox'))

    expect(
      screen.getByText(/no remembered cities match the current text/i),
    ).toBeInTheDocument()
  })
})

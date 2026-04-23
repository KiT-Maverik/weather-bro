import type { ComponentProps } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { readSearchHistory } from '../../config/store'
import { createAppStore } from '../../config/store/store'
import AppHeader from './AppHeader'

function renderAppHeader(overrides: Partial<ComponentProps<typeof AppHeader>> = {}) {
  const store = createAppStore()
  const props: ComponentProps<typeof AppHeader> = {
    query: '',
    onQueryChange: vi.fn(),
    onSearchSubmit: vi.fn(),
    onHistorySelect: vi.fn(),
    ...overrides,
  }

  store.dispatch(readSearchHistory(['Kyiv', 'Lviv']))

  return {
    props,
    store,
    user: userEvent.setup(),
    ...render(
      <Provider store={store}>
        <AppHeader {...props} />
      </Provider>,
    ),
  }
}

describe('AppHeader', () => {
  it('disables submit when query is empty or whitespace only', () => {
    renderAppHeader({ query: '   ' })

    expect(
      screen.getByRole('button', { name: /get forecast/i }),
    ).toBeDisabled()
  })

  it('enables submit and forwards the form submit handler', async () => {
    const { props } = renderAppHeader({ query: 'Kyiv' })

    const submitButton = screen.getByRole('button', { name: /get forecast/i })
    const form = submitButton.closest('form')

    expect(submitButton).toBeEnabled()
    expect(form).not.toBeNull()

    fireEvent.submit(form!)

    expect(props.onSearchSubmit).toHaveBeenCalledTimes(1)
  })

  it('renders the dropdown and forwards history item actions', async () => {
    const { user, props } = renderAppHeader({
      query: '',
    })

    await user.click(screen.getByRole('searchbox'))
    await user.click(
      screen.getByRole('button', {
        name: /delete lviv from remembered cities/i,
      }),
    )
    expect(screen.queryByRole('button', { name: 'Lviv' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Kyiv' }))
    expect(props.onHistorySelect).toHaveBeenCalledWith('Kyiv')
  })

  it('shows the empty dropdown state when history is open but no visible matches remain', () => {
    renderAppHeader({
      query: 'Rome',
    })

    fireEvent.focus(screen.getByRole('searchbox'))
    expect(
      screen.getByText(/no remembered cities match the current text/i),
    ).toBeInTheDocument()
  })
})

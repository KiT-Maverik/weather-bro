import { createRef, type ComponentProps } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import AppHeader from './AppHeader'

function renderAppHeader(overrides: Partial<ComponentProps<typeof AppHeader>> = {}) {
  const props: ComponentProps<typeof AppHeader> = {
    query: '',
    isHistoryOpen: false,
    searchHistory: [],
    visibleSearchHistory: [],
    searchAreaRef: createRef<HTMLDivElement>(),
    onQueryChange: vi.fn(),
    onSearchFocus: vi.fn(),
    onSearchSubmit: vi.fn(),
    onHistorySelect: vi.fn(),
    onHistoryDelete: vi.fn(),
    ...overrides,
  }

  return {
    props,
    user: userEvent.setup(),
    ...render(<AppHeader {...props} />),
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
      isHistoryOpen: true,
      searchHistory: ['Kyiv', 'Lviv'],
      visibleSearchHistory: ['Kyiv', 'Lviv'],
    })

    await user.click(screen.getByRole('button', { name: 'Kyiv' }))
    expect(props.onHistorySelect).toHaveBeenCalledWith('Kyiv')

    await user.click(
      screen.getByRole('button', {
        name: /delete lviv from remembered cities/i,
      }),
    )
    expect(props.onHistoryDelete).toHaveBeenCalledWith('Lviv')
  })

  it('shows the empty dropdown state when history is open but no visible matches remain', () => {
    renderAppHeader({
      isHistoryOpen: true,
      searchHistory: ['Kyiv'],
      visibleSearchHistory: [],
    })

    expect(
      screen.getByText(/no remembered cities match the current text/i),
    ).toBeInTheDocument()
  })
})

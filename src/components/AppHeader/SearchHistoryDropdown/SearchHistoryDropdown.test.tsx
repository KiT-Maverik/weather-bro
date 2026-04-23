import type { ComponentProps } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import SearchHistoryDropdown from './SearchHistoryDropdown'

function renderSearchHistoryDropdown(
  overrides: Partial<ComponentProps<typeof SearchHistoryDropdown>> = {},
) {
  const props: ComponentProps<typeof SearchHistoryDropdown> = {
    visibleSearchHistory: [],
    onHistorySelect: vi.fn(),
    onHistoryDelete: vi.fn(),
    isVisible: true,
    ...overrides,
  }

  return {
    props,
    user: userEvent.setup(),
    ...render(<SearchHistoryDropdown {...props} />),
  }
}

describe('SearchHistoryDropdown', () => {
  it('renders nothing when hidden', () => {
    const { container } = renderSearchHistoryDropdown({ isVisible: false })
    expect(container).toBeEmptyDOMElement()
  })

  it('renders empty state when visible history is empty', () => {
    renderSearchHistoryDropdown()
    expect(
      screen.getByText(/no remembered cities match the current text/i),
    ).toBeInTheDocument()
  })

  it('renders history items and forwards actions', async () => {
    const { props, user } = renderSearchHistoryDropdown({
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
})

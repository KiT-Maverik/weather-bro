import type { ComponentProps } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import SearchHistorySection from './SearchHistorySection'

function renderSearchHistorySection(
  overrides: Partial<ComponentProps<typeof SearchHistorySection>> = {},
) {
  const props: ComponentProps<typeof SearchHistorySection> = {
    searchHistory: [],
    canUndoClear: false,
    undoProgress: 0,
    onHistorySelect: vi.fn(),
    onHistoryDelete: vi.fn(),
    onClearHistory: vi.fn(),
    onUndoClear: vi.fn(),
    ...overrides,
  }

  return {
    props,
    user: userEvent.setup(),
    ...render(<SearchHistorySection {...props} />),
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

  it('renders history list and forwards actions', async () => {
    const { props, user } = renderSearchHistorySection({
      searchHistory: ['Kyiv', 'Lviv'],
    })

    expect(screen.getByText('Kyiv')).toBeInTheDocument()
    expect(screen.getByText('Lviv')).toBeInTheDocument()

    await user.click(screen.getAllByRole('button', { name: /view forecast/i })[0])
    expect(props.onHistorySelect).toHaveBeenCalledWith('Kyiv')

    await user.click(
      screen.getByRole('button', { name: /delete lviv from search history/i }),
    )
    expect(props.onHistoryDelete).toHaveBeenCalledWith('Lviv')

    await user.click(screen.getByRole('button', { name: /clear history/i }))
    expect(props.onClearHistory).toHaveBeenCalledTimes(1)
  })

  it('renders undo controls when history can be restored', async () => {
    const { props, user } = renderSearchHistorySection({
      canUndoClear: true,
      undoProgress: 64,
    })

    expect(screen.getByRole('button', { name: /undo/i })).toBeInTheDocument()
    expect(screen.queryByText(/history cleared/i)).not.toBeInTheDocument()
    expect(screen.getByTestId('undo-progress-bar')).toBeInTheDocument()
    expect(screen.getByTestId('undo-progress-value')).toHaveStyle({
      transform: 'scaleX(0.64)',
    })

    await user.click(screen.getByRole('button', { name: /undo/i }))
    expect(props.onUndoClear).toHaveBeenCalledTimes(1)
  })
})

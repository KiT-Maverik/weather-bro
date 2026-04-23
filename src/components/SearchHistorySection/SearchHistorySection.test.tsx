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
    onHistorySelect: vi.fn(),
    onHistoryDelete: vi.fn(),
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
  })
})

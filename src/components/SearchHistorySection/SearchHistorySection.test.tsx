import type { ComponentProps } from 'react'
import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { readSearchHistory, scheduleClear } from '../../config/store'
import { createAppStore } from '../../config/store/store'
import SearchHistorySection from './SearchHistorySection'

function renderSearchHistorySection(
  overrides: Partial<ComponentProps<typeof SearchHistorySection>> = {},
  options: {
    initialHistory?: string[]
    shouldScheduleClear?: boolean
  } = {},
) {
  const store = createAppStore()
  const props: ComponentProps<typeof SearchHistorySection> = {
    onHistorySelect: vi.fn(),
    ...overrides,
  }

  if (options.initialHistory) {
    store.dispatch(readSearchHistory(options.initialHistory))
  }

  if (options.shouldScheduleClear) {
    store.dispatch(scheduleClear())
  }

  return {
    props,
    store,
    user: userEvent.setup(),
    ...render(
      <Provider store={store}>
        <SearchHistorySection {...props} />
      </Provider>,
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

  it('renders history list and forwards actions', async () => {
    const { props, user } = renderSearchHistorySection({}, {
      initialHistory: ['Kyiv', 'Lviv'],
    })

    expect(screen.getByText('Kyiv')).toBeInTheDocument()
    expect(screen.getByText('Lviv')).toBeInTheDocument()

    await user.click(screen.getAllByRole('button', { name: /view forecast/i })[0])
    expect(props.onHistorySelect).toHaveBeenCalledWith('Kyiv')

    await user.click(
      screen.getByRole('button', { name: /delete lviv from search history/i }),
    )
    expect(screen.queryByText('Lviv')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /clear history/i }))
    expect(screen.getByRole('button', { name: /undo/i })).toBeInTheDocument()
  })

  it('renders undo controls when history can be restored', async () => {
    const { props, user } = renderSearchHistorySection(
      {},
      {
        initialHistory: ['Kyiv'],
        shouldScheduleClear: true,
      },
    )

    expect(screen.getByRole('button', { name: /undo/i })).toBeInTheDocument()
    expect(screen.getByTestId('undo-progress-bar')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /undo/i }))
    expect(screen.getByText('Kyiv')).toBeInTheDocument()
    expect(props.onHistorySelect).not.toHaveBeenCalled()
  })
})

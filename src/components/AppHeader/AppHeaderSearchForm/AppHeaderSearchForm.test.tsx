import type { ComponentProps } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import AppHeaderSearchForm from './AppHeaderSearchForm'

function renderAppHeaderSearchForm(
  overrides: Partial<ComponentProps<typeof AppHeaderSearchForm>> = {},
) {
  const props: ComponentProps<typeof AppHeaderSearchForm> = {
    query: '',
    onQueryChange: vi.fn(),
    onSearchFocus: vi.fn(),
    onSearchSubmit: vi.fn(),
    ...overrides,
  }

  return {
    props,
    user: userEvent.setup(),
    ...render(<AppHeaderSearchForm {...props} />),
  }
}

describe('AppHeaderSearchForm', () => {
  it('disables submit for empty input', () => {
    renderAppHeaderSearchForm({ query: '   ' })

    expect(
      screen.getByRole('button', { name: /get forecast/i }),
    ).toBeDisabled()
  })

  it('forwards change, focus, and submit handlers', async () => {
    const { props, user } = renderAppHeaderSearchForm({ query: 'Kyiv' })

    const input = screen.getByRole('searchbox')
    await user.click(input)
    expect(props.onSearchFocus).toHaveBeenCalledTimes(1)

    await user.type(input, 'a')
    expect(props.onQueryChange).toHaveBeenCalled()

    const form = input.closest('form')
    expect(form).not.toBeNull()

    fireEvent.submit(form!)
    expect(props.onSearchSubmit).toHaveBeenCalledTimes(1)
  })
})

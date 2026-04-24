import { describe, expect, it } from 'vitest'
import { page } from './pages.constants'

describe('page constants', () => {
  it('defines stable route paths', () => {
    expect(page.forecast.path).toBe('/')
    expect(page.history.path).toBe('/history')
  })

  it('builds the forecast href without a city', () => {
    expect(page.forecast.buildHref()).toBe('/')
    expect(page.forecast.buildHref('   ')).toBe('/')
  })

  it('builds the forecast href with a trimmed and encoded city', () => {
    expect(page.forecast.buildHref('Kyiv')).toBe('/?city=Kyiv')
    expect(page.forecast.buildHref('  New York  ')).toBe('/?city=New+York')
  })

  it('builds the history href', () => {
    expect(page.history.buildHref()).toBe('/history')
  })
})

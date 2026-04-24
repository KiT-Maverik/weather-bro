import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createAppStore } from '../store'
import {
  cancelClear,
  readSearchHistory,
  scheduleClear,
  UNDO_CLEAR_DURATION_MS,
} from './searchHistory.slice'

describe('searchHistory listener middleware', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
  })

  it('updates undo progress over time and clears automatically', async () => {
    const store = createAppStore()
    store.dispatch(readSearchHistory(['Kyiv', 'Lviv']))

    store.dispatch(scheduleClear())

    expect(store.getState().searchHistory.items).toEqual([])
    expect(store.getState().searchHistory.undoSnapshot).toEqual(['Kyiv', 'Lviv'])
    expect(store.getState().searchHistory.undoProgress).toBe(100)

    await vi.advanceTimersByTimeAsync(1000)

    expect(store.getState().searchHistory.undoProgress).toBeLessThan(100)
    expect(store.getState().searchHistory.undoProgress).toBeGreaterThan(0)

    await vi.advanceTimersByTimeAsync(UNDO_CLEAR_DURATION_MS - 1000)

    expect(store.getState().searchHistory.items).toEqual([])
    expect(store.getState().searchHistory.undoSnapshot).toBeNull()
    expect(store.getState().searchHistory.undoProgress).toBe(0)
  })

  it('cancels the scheduled clear and restores history', async () => {
    const store = createAppStore()
    store.dispatch(readSearchHistory(['Kyiv', 'Lviv']))

    store.dispatch(scheduleClear())
    store.dispatch(cancelClear())

    expect(store.getState().searchHistory.items).toEqual(['Kyiv', 'Lviv'])
    expect(store.getState().searchHistory.undoSnapshot).toBeNull()
    expect(store.getState().searchHistory.undoProgress).toBe(0)

    await vi.advanceTimersByTimeAsync(UNDO_CLEAR_DURATION_MS)

    expect(store.getState().searchHistory.items).toEqual(['Kyiv', 'Lviv'])
    expect(store.getState().searchHistory.undoSnapshot).toBeNull()
    expect(store.getState().searchHistory.undoProgress).toBe(0)
  })

  it('keeps timer ownership isolated per store instance', async () => {
    const firstStore = createAppStore()
    const secondStore = createAppStore()

    firstStore.dispatch(readSearchHistory(['Kyiv']))
    secondStore.dispatch(readSearchHistory(['Lviv']))

    firstStore.dispatch(scheduleClear())
    await vi.advanceTimersByTimeAsync(500)
    secondStore.dispatch(scheduleClear())
    firstStore.dispatch(cancelClear())

    await vi.advanceTimersByTimeAsync(UNDO_CLEAR_DURATION_MS)

    expect(firstStore.getState().searchHistory.items).toEqual(['Kyiv'])
    expect(firstStore.getState().searchHistory.undoSnapshot).toBeNull()

    expect(secondStore.getState().searchHistory.items).toEqual([])
    expect(secondStore.getState().searchHistory.undoSnapshot).toBeNull()
    expect(secondStore.getState().searchHistory.undoProgress).toBe(0)
  })
})

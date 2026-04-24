import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit'
import {
  cancelClear,
  clear,
  deleteSearchQuery,
  readSearchHistory,
  rememberSearchQuery,
  scheduleClear,
  setUndoProgress,
  UNDO_CLEAR_DURATION_MS,
} from './searchHistory.slice'

export function createSearchHistoryListenerMiddleware() {
  const searchHistoryListenerMiddleware = createListenerMiddleware()
  let clearTimeoutId: number | null = null
  let undoProgressIntervalId: number | null = null

  function clearUndoTimers() {
    if (clearTimeoutId !== null) {
      window.clearTimeout(clearTimeoutId)
      clearTimeoutId = null
    }

    if (undoProgressIntervalId !== null) {
      window.clearInterval(undoProgressIntervalId)
      undoProgressIntervalId = null
    }
  }

  searchHistoryListenerMiddleware.startListening({
    actionCreator: scheduleClear,
    effect: (_, listenerApi) => {
      const state = listenerApi.getState() as {
        searchHistory: {
          undoSnapshot: string[] | null
        }
      }

      if (!state.searchHistory.undoSnapshot) {
        return
      }

      const startedAt = Date.now()

      clearUndoTimers()

      undoProgressIntervalId = window.setInterval(() => {
        const elapsed = Date.now() - startedAt
        const nextProgress = Math.max(
          0,
          ((UNDO_CLEAR_DURATION_MS - elapsed) / UNDO_CLEAR_DURATION_MS) * 100,
        )

        listenerApi.dispatch(setUndoProgress(nextProgress))
      }, 100)

      clearTimeoutId = window.setTimeout(() => {
        clearUndoTimers()
        listenerApi.dispatch(clear())
      }, UNDO_CLEAR_DURATION_MS)
    },
  })

  searchHistoryListenerMiddleware.startListening({
    matcher: isAnyOf(
      cancelClear,
      clear,
      deleteSearchQuery,
      readSearchHistory,
      rememberSearchQuery,
    ),
    effect: () => {
      clearUndoTimers()
    },
  })

  return searchHistoryListenerMiddleware
}

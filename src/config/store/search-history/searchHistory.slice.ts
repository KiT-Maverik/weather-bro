import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { HISTORY_SIZE } from '../../constants/product.constants.ts'

export const UNDO_CLEAR_DURATION_MS = 5000

type SearchHistoryState = {
  items: string[]
  undoSnapshot: string[] | null
  undoProgress: number
}

const initialState: SearchHistoryState = {
  items: [],
  undoSnapshot: null,
  undoProgress: 0,
}

function resetUndoState(state: SearchHistoryState) {
  state.undoSnapshot = null
  state.undoProgress = 0
}

function normalizeHistory(values: string[]) {
  const normalizedHistory: string[] = []

  for (const value of values) {
    const trimmedValue = value.trim()

    if (
      trimmedValue &&
      !normalizedHistory.some(
        (existingValue) => existingValue.toLowerCase() === trimmedValue.toLowerCase(),
      )
    ) {
      normalizedHistory.push(trimmedValue)
    }

    if (normalizedHistory.length === HISTORY_SIZE) {
      break
    }
  }

  return normalizedHistory
}

const searchHistorySlice = createSlice({
  name: 'searchHistory',
  initialState,
  reducers: {
    readSearchHistory(state, action: PayloadAction<string[]>) {
      state.items = normalizeHistory(action.payload)
      resetUndoState(state)
    },
    rememberSearchQuery(state, action: PayloadAction<string>) {
      const trimmedValue = action.payload.trim()

      if (!trimmedValue) {
        return
      }

      const nextHistory = state.items.filter(
        (item) => item.toLowerCase() !== trimmedValue.toLowerCase(),
      )

      state.items = [trimmedValue, ...nextHistory].slice(0, HISTORY_SIZE)
      resetUndoState(state)
    },
    deleteSearchQuery(state, action: PayloadAction<string>) {
      state.items = state.items.filter(
        (item) => item.toLowerCase() !== action.payload.toLowerCase(),
      )
      resetUndoState(state)
    },
    scheduleClear(state) {
      if (state.items.length === 0) {
        return
      }

      state.undoSnapshot = [...state.items]
      state.undoProgress = 100
      state.items = []
    },
    setUndoProgress(state, action: PayloadAction<number>) {
      if (!state.undoSnapshot) {
        return
      }

      state.undoProgress = action.payload
    },
    cancelClear(state) {
      if (state.undoSnapshot) {
        state.items = state.undoSnapshot
      }

      resetUndoState(state)
    },
    clear(state) {
      resetUndoState(state)
    },
  },
})

export const {
  cancelClear,
  clear,
  deleteSearchQuery,
  readSearchHistory,
  rememberSearchQuery,
  scheduleClear,
  setUndoProgress,
} = searchHistorySlice.actions

export default searchHistorySlice.reducer

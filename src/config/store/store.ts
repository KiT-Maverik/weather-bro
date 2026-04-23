import { configureStore } from '@reduxjs/toolkit'
import { LOCAL_STORAGE_TOKEN } from '../constants/local-storage.constants.ts'
import searchHistoryReducer from './search-history/searchHistory.slice'
import { createSearchHistoryListenerMiddleware } from './search-history/searchHistory.listeners'

export function createAppStore() {
  const searchHistoryListenerMiddleware = createSearchHistoryListenerMiddleware()

  const store = configureStore({
    reducer: {
      searchHistory: searchHistoryReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().prepend(searchHistoryListenerMiddleware.middleware),
  })

  let previousHistory = store.getState().searchHistory.items

  store.subscribe(() => {
    const nextHistory = store.getState().searchHistory.items

    if (nextHistory === previousHistory) {
      return
    }

    previousHistory = nextHistory
    window.localStorage.setItem(
      LOCAL_STORAGE_TOKEN.HISTORY,
      JSON.stringify(nextHistory),
    )
  })

  return store
}

export const store = createAppStore()

export type AppStore = ReturnType<typeof createAppStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']

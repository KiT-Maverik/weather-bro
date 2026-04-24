import { configureStore } from '@reduxjs/toolkit'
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

  return store
}

export const store = createAppStore()

export type AppStore = ReturnType<typeof createAppStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']

import { LOCAL_STORAGE_TOKEN } from '../../constants/local-storage.constants.ts'

type SearchHistoryStore = {
  getState: () => {
    searchHistory: {
      items: string[]
    }
  }
  subscribe: (listener: () => void) => () => void
}

export function syncSearchHistoryPersistence(store: SearchHistoryStore) {
  let previousHistory = store.getState().searchHistory.items

  return store.subscribe(() => {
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
}

export const searchHistoryStorageKey = 'weather-city-search-history'
export const maxRememberedQueries = 5

export function getStoredSearchHistory() {
  if (typeof window === 'undefined') {
    return []
  }

  const storedHistory = window.localStorage.getItem(searchHistoryStorageKey)

  if (!storedHistory) {
    return []
  }

  try {
    const parsedHistory = JSON.parse(storedHistory)

    if (!Array.isArray(parsedHistory)) {
      return []
    }

    const uniqueHistory: string[] = []

    for (const value of parsedHistory) {
      if (
        typeof value === 'string' &&
        !uniqueHistory.some(
          (existingValue) => existingValue.toLowerCase() === value.toLowerCase(),
        )
      ) {
        uniqueHistory.push(value)
      }

      if (uniqueHistory.length === maxRememberedQueries) {
        break
      }
    }

    return uniqueHistory
  } catch {
    return []
  }
}

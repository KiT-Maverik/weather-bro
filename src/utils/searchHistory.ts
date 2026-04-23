import {LOCAL_STORAGE_TOKEN} from "../config/constants/local-storage.constants.ts";
import {HISTORY_SIZE} from "../config/constants/product.constants.ts";

export function getStoredSearchHistory() {
  if (typeof window === 'undefined') {
    return []
  }

  const storedHistory = window.localStorage.getItem(LOCAL_STORAGE_TOKEN.HISTORY)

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

      if (uniqueHistory.length === HISTORY_SIZE) {
        break
      }
    }

    return uniqueHistory
  } catch {
    return []
  }
}

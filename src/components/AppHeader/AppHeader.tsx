import type { FormEvent, RefObject } from 'react'
import styles from './AppHeader.module.css'

type AppHeaderProps = {
  query: string
  isHistoryOpen: boolean
  searchHistory: string[]
  visibleSearchHistory: string[]
  searchAreaRef: RefObject<HTMLDivElement | null>
  onQueryChange: (value: string) => void
  onSearchFocus: () => void
  onSearchSubmit: (event: FormEvent<HTMLFormElement>) => void
  onHistorySelect: (value: string) => void
  onHistoryDelete: (value: string) => void
}

function AppHeader({
  query,
  isHistoryOpen,
  searchHistory,
  visibleSearchHistory,
  searchAreaRef,
  onQueryChange,
  onSearchFocus,
  onSearchSubmit,
  onHistorySelect,
  onHistoryDelete,
}: AppHeaderProps) {
  return (
    <header className={styles.appHeader}>
      <div className={styles.brandBlock}>
        <p className={styles.eyebrow}>City Forecast</p>
        <h1>Weather forecast for any submitted city</h1>
      </div>

      <div className={styles.searchArea} ref={searchAreaRef}>
        <form className={styles.searchBar} onSubmit={onSearchSubmit}>
          <label className={styles.searchInput} htmlFor="city-search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M10.5 4a6.5 6.5 0 1 0 4.04 11.6l4.43 4.42 1.41-1.41-4.42-4.43A6.5 6.5 0 0 0 10.5 4Zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z"
                fill="currentColor"
              />
            </svg>
            <input
              id="city-search"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              onFocus={onSearchFocus}
              placeholder="Enter a city name"
            />
          </label>
          <button className={styles.submitButton} type="submit">
            Get forecast
          </button>
        </form>

        {isHistoryOpen && searchHistory.length > 0 ? (
          <div className={styles.searchHistoryDropdown}>
            <div className={styles.searchHistoryHeader}>
              <p className={styles.sectionLabel}>Recent cities</p>
              <span>{visibleSearchHistory.length} shown</span>
            </div>

            {visibleSearchHistory.length > 0 ? (
              <ul className={styles.searchHistoryList}>
                {visibleSearchHistory.map((item) => (
                  <li className={styles.searchHistoryItem} key={item}>
                    <button
                      className={styles.historyOption}
                      type="button"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => onHistorySelect(item)}
                    >
                      {item}
                    </button>
                    <button
                      className={styles.historyDelete}
                      type="button"
                      aria-label={`Delete ${item} from remembered cities`}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => onHistoryDelete(item)}
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.searchHistoryEmpty}>
                No remembered cities match the current text.
              </p>
            )}
          </div>
        ) : null}
      </div>
    </header>
  )
}

export default AppHeader

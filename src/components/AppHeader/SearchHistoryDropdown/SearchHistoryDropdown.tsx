import locale from './SearchHistoryDropdown.locale.ts'
import styles from './SearchHistoryDropdown.module.css'

type SearchHistoryDropdownProps = {
  visibleSearchHistory: string[]
  onHistorySelect: (value: string) => void
  onHistoryDelete: (value: string) => void
  isVisible: boolean
}

function SearchHistoryDropdown({
  visibleSearchHistory,
  onHistorySelect,
  onHistoryDelete,
  isVisible,
}: SearchHistoryDropdownProps) {
  if (!isVisible) {
    return null
  }

  return (
    <div className={styles.searchHistoryDropdown}>
      <div className={styles.searchHistoryHeader}>
        <p className={styles.recentCitiesLabel}>{locale.recentCities}</p>
        <span>{locale.shownCount(visibleSearchHistory.length)}</span>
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
                aria-label={locale.deleteAriaLabel(item)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => onHistoryDelete(item)}
              >
                {locale.deleteLabel}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.searchHistoryEmpty}>{locale.searchHistoryEmpty}</p>
      )}
    </div>
  )
}

export default SearchHistoryDropdown

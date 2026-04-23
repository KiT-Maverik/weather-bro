import styles from './SearchHistorySection.module.css'

type SearchHistorySectionProps = {
  searchHistory: string[]
  onHistorySelect: (value: string) => void
  onHistoryDelete: (value: string) => void
}

function SearchHistorySection({
  searchHistory,
  onHistorySelect,
  onHistoryDelete,
}: SearchHistorySectionProps) {
  return (
    <section className={styles.historySection}>
      <div className={styles.sectionHeading}>
        <div>
          <p className={styles.sectionLabel}>Search history</p>
          <p className={styles.sectionSummary}>
            Cities you searched for most recently.
          </p>
        </div>
      </div>

      {searchHistory.length > 0 ? (
        <ul className={styles.historyPanelList}>
          {searchHistory.map((city) => (
            <li className={styles.historyPanelItem} key={city}>
              <div className={styles.historyPanelCopy}>
                <p className={styles.cardCategory}>Remembered city</p>
                <h3>{city}</h3>
              </div>
              <div className={styles.historyPanelActions}>
                <button
                  className={styles.historyActionButton}
                  type="button"
                  onClick={() => onHistorySelect(city)}
                >
                  View forecast
                </button>
                <button
                  className={styles.historyDelete}
                  type="button"
                  aria-label={`Delete ${city} from search history`}
                  onClick={() => onHistoryDelete(city)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.emptyState}>
          <h3>No city history yet</h3>
          <p>Your searched cities will appear here after you submit them.</p>
        </div>
      )}
    </section>
  )
}

export default SearchHistorySection

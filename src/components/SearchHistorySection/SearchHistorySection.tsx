import locale from './SearchHistorySection.locale.ts'
import styles from './SearchHistorySection.module.css'

type SearchHistorySectionProps = {
  searchHistory: string[]
  canUndoClear: boolean
  undoProgress: number
  onHistorySelect: (value: string) => void
  onHistoryDelete: (value: string) => void
  onClearHistory: () => void
  onUndoClear: () => void
}

function SearchHistorySection({
  searchHistory,
  canUndoClear,
  undoProgress,
  onHistorySelect,
  onHistoryDelete,
  onClearHistory,
  onUndoClear,
}: SearchHistorySectionProps) {
  const isActionDisabled = searchHistory.length === 0 && !canUndoClear

  return (
    <section className={styles.historySection}>
      <div className={styles.sectionHeading}>
        <div>
          <p className={styles.sectionLabel}>{locale.sectionLabel}</p>
          <p className={styles.sectionSummary}>{locale.sectionSummary}</p>
        </div>
        <div className={styles.historyToolbar}>
          <div className={styles.clearHistoryControl}>
            <button
              className={styles.clearHistoryButton}
              type="button"
              disabled={isActionDisabled}
              onClick={canUndoClear ? onUndoClear : onClearHistory}
            >
              {canUndoClear ? locale.undoClear : locale.clearHistory}
            </button>
            {canUndoClear ? (
              <div
                className={styles.undoProgressBar}
                aria-hidden="true"
                data-testid="undo-progress-bar"
              >
                <span
                  className={styles.undoProgressValue}
                  data-testid="undo-progress-value"
                  style={{ transform: `scaleX(${undoProgress / 100})` }}
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {searchHistory.length > 0 ? (
        <ul className={styles.historyPanelList}>
          {searchHistory.map((city) => (
            <li className={styles.historyPanelItem} key={city}>
              <div className={styles.historyPanelCopy}>
                <p className={styles.cardCategory}>{locale.cardLabel}</p>
                <h3>{city}</h3>
              </div>
              <div className={styles.historyPanelActions}>
                <button
                  className={styles.historyActionButton}
                  type="button"
                  onClick={() => onHistorySelect(city)}
                >
                  {locale.viewForecast}
                </button>
                <button
                  className={styles.historyDelete}
                  type="button"
                  aria-label={locale.deleteAriaLabel(city)}
                  onClick={() => onHistoryDelete(city)}
                >
                  {locale.deleteLabel}
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.emptyState}>
          <h3>{locale.emptyTitle}</h3>
          <p>{locale.emptyDescription}</p>
        </div>
      )}
    </section>
  )
}

export default SearchHistorySection

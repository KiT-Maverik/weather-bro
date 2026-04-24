import {
  cancelClear,
  deleteSearchQuery,
  rememberSearchQuery,
  scheduleClear,
  useAppDispatch,
  useAppSelector,
} from '../../config/store'
import { useNavigate } from 'react-router-dom'
import { page } from '../../config/constants/pages.constants.ts'
import locale from './SearchHistorySection.locale.ts'
import styles from './SearchHistorySection.module.css'

function SearchHistorySection() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const searchHistory = useAppSelector((state) => state.searchHistory.items)
  const canUndoClear = useAppSelector(
    (state) => state.searchHistory.undoSnapshot !== null,
  )
  const undoProgress = useAppSelector((state) => state.searchHistory.undoProgress)
  const isActionDisabled = searchHistory.length === 0 && !canUndoClear

  function handleHistorySelect(city: string) {
    dispatch(rememberSearchQuery(city))
    navigate(page.forecast.buildHref(city))
  }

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
              onClick={() =>
                dispatch(canUndoClear ? cancelClear() : scheduleClear())
              }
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
                  onClick={() => handleHistorySelect(city)}
                >
                  {locale.viewForecast}
                </button>
                <button
                  className={styles.historyDelete}
                  type="button"
                  aria-label={locale.deleteAriaLabel(city)}
                  onClick={() => dispatch(deleteSearchQuery(city))}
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

import ForecastGrid from './ForecastGrid/ForecastGrid'
import ForecastErrorState from './states/ForecastErrorState'
import ForecastIdleState from './states/ForecastIdleState'
import ForecastLoadingState from './states/ForecastLoadingState'
import locale from './ForecastSection.locale.ts'
import styles from './ForecastSection.module.css'
import type { ForecastSectionProps } from './ForecastSection.types'

function ForecastSection({
  status,
  submittedCity,
  weatherReport,
  errorMessage,
}: ForecastSectionProps) {
  function renderContent() {
    switch (status) {
      case 'loading':
        return <ForecastLoadingState submittedCity={submittedCity} />
      case 'error':
        return <ForecastErrorState errorMessage={errorMessage} />
      case 'idle':
        return <ForecastIdleState />
      case 'success':
        return weatherReport ? <ForecastGrid weatherReport={weatherReport} /> : null
      default:
        return null
    }
  }

  return (
    <section className={styles.weatherSection}>
      <div className={styles.sectionHeading}>
        <div>
          <p className={styles.sectionLabel}>{locale.sectionLabel}</p>
          <p className={styles.sectionSummary}>
            {weatherReport?.cityLabel ?? locale.sectionSummaryEmpty}
          </p>
        </div>
      </div>
      {renderContent()}
    </section>
  )
}

export default ForecastSection

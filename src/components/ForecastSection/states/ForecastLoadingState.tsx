import locale from '../ForecastSection.locale.ts'
import styles from '../ForecastSection.module.css'
import type { ForecastLoadingStateProps } from '../ForecastSection.types'

function ForecastLoadingState({ submittedCity }: ForecastLoadingStateProps) {
  return (
    <div className={styles.weatherState}>
      <h3>{locale.loadingTitle}</h3>
      <p>{locale.loadingDescription(submittedCity)}</p>
    </div>
  )
}

export default ForecastLoadingState

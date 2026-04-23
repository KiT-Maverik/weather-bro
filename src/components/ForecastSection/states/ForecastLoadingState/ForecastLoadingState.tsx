import locale from './ForecastLoadingState.locale.ts'
import styles from './ForecastLoadingState.module.css'

export type ForecastLoadingStateProps = {
    submittedCity: string
}

function ForecastLoadingState({ submittedCity }: ForecastLoadingStateProps) {
  return (
    <div className={styles.weatherState}>
      <h3>{locale.title}</h3>
      <p>{locale.description(submittedCity)}</p>
    </div>
  )
}

export default ForecastLoadingState

import locale from '../ForecastSection.locale.ts'
import styles from '../ForecastSection.module.css'
import type { ForecastErrorStateProps } from '../ForecastSection.types'

function ForecastErrorState({ errorMessage }: ForecastErrorStateProps) {
  return (
    <div className={`${styles.weatherState} ${styles.weatherStateError}`}>
      <h3>{locale.errorTitle}</h3>
      <p>{errorMessage}</p>
    </div>
  )
}

export default ForecastErrorState

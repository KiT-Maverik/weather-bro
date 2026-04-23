import locale from './ForecastErrorState.locale.ts'
import styles from './ForecastErrorState.module.css'

export type ForecastErrorStateProps = {
    errorMessage: string
}

function ForecastErrorState({ errorMessage }: ForecastErrorStateProps) {
  return (
    <div className={styles.weatherState}>
      <h3>{locale.title}</h3>
      <p>{errorMessage}</p>
    </div>
  )
}

export default ForecastErrorState

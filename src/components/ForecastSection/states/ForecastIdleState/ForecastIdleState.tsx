import locale from './ForecastIdleState.locale.ts'
import styles from './ForecastIdleState.module.css'

function ForecastIdleState() {
  return (
    <div className={styles.weatherState}>
      <h3>{locale.title}</h3>
      <p>{locale.description}</p>
    </div>
  )
}

export default ForecastIdleState

import locale from '../ForecastSection.locale.ts'
import styles from '../ForecastSection.module.css'

function ForecastIdleState() {
  return (
    <div className={styles.weatherState}>
      <h3>{locale.idleTitle}</h3>
      <p>{locale.idleDescription}</p>
    </div>
  )
}

export default ForecastIdleState

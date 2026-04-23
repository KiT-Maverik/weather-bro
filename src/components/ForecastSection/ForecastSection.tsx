import type { WeatherReport, WeatherStatus } from '../../types/weather'
import locale from './ForecastSection.locale.ts'
import styles from './ForecastSection.module.css'

type ForecastSectionProps = {
  status: WeatherStatus
  submittedCity: string
  weatherReport: WeatherReport | null
  errorMessage: string
}

function ForecastSection({
  status,
  submittedCity,
  weatherReport,
  errorMessage,
}: ForecastSectionProps) {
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

      {status === 'loading' ? (
        <div className={styles.weatherState}>
          <h3>{locale.loadingTitle}</h3>
          <p>{locale.loadingDescription(submittedCity)}</p>
        </div>
      ) : null}

      {status === 'error' ? (
        <div className={`${styles.weatherState} ${styles.weatherStateError}`}>
          <h3>{locale.errorTitle}</h3>
          <p>{errorMessage}</p>
        </div>
      ) : null}

      {status === 'idle' ? (
        <div className={styles.weatherState}>
          <h3>{locale.idleTitle}</h3>
          <p>{locale.idleDescription}</p>
        </div>
      ) : null}

      {status === 'success' && weatherReport ? (
        <div className={styles.weatherGrid}>
          <article className={`${styles.weatherCard} ${styles.weatherCardFeature}`}>
            <p className={styles.cardCategory}>{locale.currentLabel}</p>
            <h3>{weatherReport.cityLabel}</h3>
            <p className={styles.temperatureReading}>
              {Math.round(weatherReport.currentTemperature)}
              <span>{weatherReport.temperatureUnit}</span>
            </p>
            <p className={styles.weatherDescription}>{weatherReport.description}</p>
          </article>

          <article className={styles.weatherCard}>
            <p className={styles.cardCategory}>{locale.lowLabel}</p>
            <h3>
              {Math.round(weatherReport.minTemperature)}
              {weatherReport.temperatureUnit}
            </h3>
            <p>{locale.lowDescription}</p>
          </article>

          <article className={styles.weatherCard}>
            <p className={styles.cardCategory}>{locale.highLabel}</p>
            <h3>
              {Math.round(weatherReport.maxTemperature)}
              {weatherReport.temperatureUnit}
            </h3>
            <p>{locale.highDescription}</p>
          </article>

          <article className={styles.weatherCard}>
            <p className={styles.cardCategory}>{locale.windLabel}</p>
            <h3>
              {Math.round(weatherReport.windSpeed)}
              {weatherReport.windSpeedUnit}
            </h3>
            <p>{locale.windDescription}</p>
          </article>
        </div>
      ) : null}
    </section>
  )
}

export default ForecastSection

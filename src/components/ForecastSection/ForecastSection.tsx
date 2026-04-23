import type { WeatherReport, WeatherStatus } from '../../types/weather'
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
          <p className={styles.sectionLabel}>Forecast</p>
          <p className={styles.sectionSummary}>
            {weatherReport?.cityLabel ?? 'No city submitted yet'}
          </p>
        </div>
      </div>

      {status === 'loading' ? (
        <div className={styles.weatherState}>
          <h3>Loading forecast</h3>
          <p>Checking the latest weather data for {submittedCity}.</p>
        </div>
      ) : null}

      {status === 'error' ? (
        <div className={`${styles.weatherState} ${styles.weatherStateError}`}>
          <h3>Forecast unavailable</h3>
          <p>{errorMessage}</p>
        </div>
      ) : null}

      {status === 'idle' ? (
        <div className={styles.weatherState}>
          <h3>Search for a city</h3>
          <p>
            Enter a city name above to see the current temperature, weather
            description, daily minimum and maximum, and wind speed.
          </p>
        </div>
      ) : null}

      {status === 'success' && weatherReport ? (
        <div className={styles.weatherGrid}>
          <article className={`${styles.weatherCard} ${styles.weatherCardFeature}`}>
            <p className={styles.cardCategory}>Current</p>
            <h3>{weatherReport.cityLabel}</h3>
            <p className={styles.temperatureReading}>
              {Math.round(weatherReport.currentTemperature)}
              <span>{weatherReport.temperatureUnit}</span>
            </p>
            <p className={styles.weatherDescription}>{weatherReport.description}</p>
          </article>

          <article className={styles.weatherCard}>
            <p className={styles.cardCategory}>Today&apos;s low</p>
            <h3>
              {Math.round(weatherReport.minTemperature)}
              {weatherReport.temperatureUnit}
            </h3>
            <p>Minimum temperature for the day.</p>
          </article>

          <article className={styles.weatherCard}>
            <p className={styles.cardCategory}>Today&apos;s high</p>
            <h3>
              {Math.round(weatherReport.maxTemperature)}
              {weatherReport.temperatureUnit}
            </h3>
            <p>Maximum temperature for the day.</p>
          </article>

          <article className={styles.weatherCard}>
            <p className={styles.cardCategory}>Wind</p>
            <h3>
              {Math.round(weatherReport.windSpeed)}
              {weatherReport.windSpeedUnit}
            </h3>
            <p>Current wind speed.</p>
          </article>
        </div>
      ) : null}
    </section>
  )
}

export default ForecastSection

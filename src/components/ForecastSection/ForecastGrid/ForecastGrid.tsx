import locale from './ForecastGrid.locale.ts'
import styles from './ForecastGrid.module.css'
import type {WeatherReport} from "../../../types/weather.ts";

export type ForecastGridProps = {
    weatherReport: WeatherReport
}

function ForecastGrid({ weatherReport }: ForecastGridProps) {
  return (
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
  )
}

export default ForecastGrid

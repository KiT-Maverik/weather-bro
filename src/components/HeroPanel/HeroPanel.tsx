import type { WeatherReport, WeatherStatus } from '../../types/weather'
import styles from './HeroPanel.module.css'

type HeroPanelProps = {
  searchHistoryCount: number
  weatherReport: WeatherReport | null
  status: WeatherStatus
}

function HeroPanel({
  searchHistoryCount,
  weatherReport,
  status,
}: HeroPanelProps) {
  return (
    <section className={styles.heroPanel}>
      <div>
        <p className={styles.sectionLabel}>Overview</p>
        <h2>Submit a city to load the current forecast and today&apos;s range.</h2>
      </div>
      <p className={styles.heroCopy}>
        The app resolves the city, requests forecast data, and keeps your last five
        unique city searches available in the dropdown.
      </p>
      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <strong>{searchHistoryCount}</strong>
          <span>Remembered cities</span>
        </div>
        <div className={styles.statCard}>
          <strong>
            {weatherReport ? `${Math.round(weatherReport.currentTemperature)}°` : '--'}
          </strong>
          <span>Current temperature</span>
        </div>
        <div className={styles.statCard}>
          <strong>{status === 'loading' ? '...' : status}</strong>
          <span>Forecast status</span>
        </div>
      </div>
    </section>
  )
}

export default HeroPanel

import styles from './NotesSection.module.css'

function NotesSection() {
  return (
    <section className={styles.notesStrip}>
      <div className={styles.noteCard}>
        <p className={styles.sectionLabel}>Remembered searches</p>
        <p>
          The city field keeps the last five unique submitted searches and lets users
          remove any saved city directly from the dropdown.
        </p>
      </div>
      <div className={styles.noteCard}>
        <p className={styles.sectionLabel}>Forecast source</p>
        <p>
          Forecast data is resolved from city search to coordinates and then loaded
          from Open-Meteo in the browser.
        </p>
      </div>
    </section>
  )
}

export default NotesSection

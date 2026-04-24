import { useEffect } from 'react'
import ForecastSection from '../components/ForecastSection/ForecastSection'
import { page } from '../config/constants/pages.constants.ts'
import type { WeatherReport, WeatherStatus } from '../types/weather'
import { createPageTitle } from '../utils/createPageTitle.util.ts'

type ForecastPageProps = {
  status: WeatherStatus
  submittedCity: string
  weatherReport: WeatherReport | null
  errorMessage: string
}

function ForecastPage({
  status,
  submittedCity,
  weatherReport,
  errorMessage,
}: ForecastPageProps) {
  useEffect(() => {
    document.title = createPageTitle(page.forecast.title)
  }, [])

  return (
    <div role="tabpanel" id="forecast-panel" aria-labelledby="forecast-link">
      <ForecastSection
        status={status}
        submittedCity={submittedCity}
        weatherReport={weatherReport}
        errorMessage={errorMessage}
      />
    </div>
  )
}

export default ForecastPage

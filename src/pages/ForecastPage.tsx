import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import useWeatherForecast from '../api/useWeatherForecast'
import ForecastSection from '../components/ForecastSection/ForecastSection'
import { page } from '../config/constants/pages.constants.ts'
import { createPageTitle } from '../utils/createPageTitle.util.ts'

function ForecastPage() {
  const [searchParams] = useSearchParams()
  const submittedCity = searchParams.get('city')?.trim() ?? ''
  const { weatherReport, status, errorMessage } = useWeatherForecast(submittedCity)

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

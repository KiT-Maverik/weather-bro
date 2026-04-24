import { useNavigate } from 'react-router-dom'
import { page } from '../config/constants/pages.constants.ts'
import { rememberSearchQuery, useAppDispatch } from '../config/store'

function useOpenForecast() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  function openForecast(city: string) {
    const trimmedCity = city.trim()

    if (!trimmedCity) {
      return
    }

    dispatch(rememberSearchQuery(trimmedCity))
    navigate(page.forecast.buildHref(trimmedCity))
  }

  return openForecast
}

export default useOpenForecast

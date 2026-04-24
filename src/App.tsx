import { useState, type FormEvent } from 'react'
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import useWeatherForecast from './api/useWeatherForecast'
import appStyles from './App.module.css'
import AppHeader from './components/AppHeader/AppHeader'
import type { PageMetaValue } from './config/constants/pages.constants.ts'
import { rememberSearchQuery, useAppDispatch } from './config/store'
import ForecastPage from './pages/ForecastPage'
import SearchHistoryPage from './pages/SearchHistoryPage'
import { page } from './config/constants/pages.constants.ts'

function resolvePageMetaValue(value: PageMetaValue, ...args: any[]) {
  return typeof value === 'function' ? value(...args) : value
}

function App() {
  const [query, setQuery] = useState('')
  const [submittedCity, setSubmittedCity] = useState('')
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { weatherReport, status, errorMessage } = useWeatherForecast(submittedCity)
  const forecastHref = resolvePageMetaValue(page.forecast.href)
  const historyHref = resolvePageMetaValue(page.history.href)

  function rememberQuery(value: string) {
    const trimmedValue = value.trim()

    if (!trimmedValue) {
      return
    }

    dispatch(rememberSearchQuery(trimmedValue))
  }

  function submitCity(value: string) {
    const trimmedValue = value.trim()

    if (!trimmedValue) {
      return
    }

    setQuery(trimmedValue)
    setSubmittedCity(trimmedValue)
    rememberQuery(trimmedValue)
    navigate(forecastHref)
  }

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    submitCity(query)
  }

  function handleHistorySelect(value: string) {
    submitCity(value)
  }

  return (
    <div className={appStyles.appShell}>
      <AppHeader
        query={query}
        onQueryChange={setQuery}
        onSearchSubmit={handleSearchSubmit}
        onHistorySelect={handleHistorySelect}
      />

      <main className={appStyles.content}>
        <nav className={appStyles.tabs} aria-label="Weather sections">
          <NavLink
            to={forecastHref}
            end
            id="forecast-link"
            className={({ isActive }) =>
              `${appStyles.tabButton} ${isActive ? appStyles.tabButtonActive : ''}`
            }
          >
            Forecast
          </NavLink>
          <NavLink
            to={historyHref}
            id="history-link"
            className={({ isActive }) =>
              `${appStyles.tabButton} ${isActive ? appStyles.tabButtonActive : ''}`
            }
          >
            Search history
          </NavLink>
        </nav>

        <div className={appStyles.tabPanel}>
          <Routes>
            <Route
              path={forecastHref}
              element={
                <ForecastPage
                  status={status}
                  submittedCity={submittedCity}
                  weatherReport={weatherReport}
                  errorMessage={errorMessage}
                />
              }
            />
            <Route
              path={historyHref}
              element={<SearchHistoryPage onHistorySelect={handleHistorySelect} />}
            />
          </Routes>
        </div>
      </main>
    </div>
  )
}

export default App

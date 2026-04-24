import { useState, type FormEvent } from 'react'
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import useWeatherForecast from './api/useWeatherForecast'
import appStyles from './App.module.css'
import AppHeader from './components/AppHeader/AppHeader'
import { rememberSearchQuery, useAppDispatch } from './config/store'
import ForecastPage from './pages/ForecastPage'
import SearchHistoryPage from './pages/SearchHistoryPage'
import {page} from "./config/constants/pages.constantts.ts";

function App() {
  const [query, setQuery] = useState('')
  const [submittedCity, setSubmittedCity] = useState('')
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { weatherReport, status, errorMessage } = useWeatherForecast(submittedCity)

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
    navigate('/')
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
            to={page.forecast.href}
            end
            id="forecast-link"
            className={({ isActive }) =>
              `${appStyles.tabButton} ${isActive ? appStyles.tabButtonActive : ''}`
            }
          >
            Forecast
          </NavLink>
          <NavLink
              to={page.history.href}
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
                path={page.forecast.href}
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
                path={page.history.href}
              element={<SearchHistoryPage onHistorySelect={handleHistorySelect} />}
            />
          </Routes>
        </div>
      </main>
    </div>
  )
}

export default App

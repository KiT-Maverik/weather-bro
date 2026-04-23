import { useState, type FormEvent } from 'react'
import useWeatherForecast from './api/useWeatherForecast'
import appStyles from './App.module.css'
import AppHeader from './components/AppHeader/AppHeader'
import ForecastSection from './components/ForecastSection/ForecastSection'
import SearchHistorySection from './components/SearchHistorySection/SearchHistorySection'
import { rememberSearchQuery, useAppDispatch } from './config/store'

type AppTab = 'forecast' | 'history'

function App() {
  const [query, setQuery] = useState('')
  const [submittedCity, setSubmittedCity] = useState('')
  const [activeTab, setActiveTab] = useState<AppTab>('forecast')
  const dispatch = useAppDispatch()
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
    setActiveTab('forecast')
    rememberQuery(trimmedValue)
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
        <div className={appStyles.tabs} role="tablist" aria-label="Weather sections">
          <button
            className={`${appStyles.tabButton} ${
              activeTab === 'forecast' ? appStyles.tabButtonActive : ''
            }`}
            type="button"
            role="tab"
            aria-selected={activeTab === 'forecast'}
            aria-controls="forecast-panel"
            id="forecast-tab"
            onClick={() => setActiveTab('forecast')}
          >
            Forecast
          </button>
          <button
            className={`${appStyles.tabButton} ${
              activeTab === 'history' ? appStyles.tabButtonActive : ''
            }`}
            type="button"
            role="tab"
            aria-selected={activeTab === 'history'}
            aria-controls="history-panel"
            id="history-tab"
            onClick={() => setActiveTab('history')}
          >
            Search history
          </button>
        </div>

        {activeTab === 'forecast' ? (
          <div
            className={appStyles.tabPanel}
            role="tabpanel"
            id="forecast-panel"
            aria-labelledby="forecast-tab"
          >
            <ForecastSection
              status={status}
              submittedCity={submittedCity}
              weatherReport={weatherReport}
              errorMessage={errorMessage}
            />
          </div>
        ) : (
          <div
            className={appStyles.tabPanel}
            role="tabpanel"
            id="history-panel"
            aria-labelledby="history-tab"
          >
            <SearchHistorySection onHistorySelect={handleHistorySelect} />
          </div>
        )}
      </main>
    </div>
  )
}

export default App

import { useEffect, useRef, useState, type FormEvent } from 'react'
import useWeatherForecast from './api/useWeatherForecast'
import appStyles from './App.module.css'
import AppHeader from './components/AppHeader/AppHeader'
import ForecastSection from './components/ForecastSection/ForecastSection'
import SearchHistorySection from './components/SearchHistorySection/SearchHistorySection'
import { LOCAL_STORAGE_TOKEN } from './config/constants/local-storage.constants.ts'
import { HISTORY_SIZE } from './config/constants/product.constants.ts'
import { getStoredSearchHistory } from './utils/searchHistory'

type AppTab = 'forecast' | 'history'
const UNDO_CLEAR_DURATION_MS = 5000

function App() {
  const [query, setQuery] = useState('')
  const [submittedCity, setSubmittedCity] = useState('')
  const [searchHistory, setSearchHistory] = useState<string[]>(getStoredSearchHistory)
  const [undoHistory, setUndoHistory] = useState<string[] | null>(null)
  const [undoProgress, setUndoProgress] = useState(0)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<AppTab>('forecast')
  const searchAreaRef = useRef<HTMLDivElement>(null)
  const clearHistoryTimeoutRef = useRef<number | null>(null)
  const clearHistoryIntervalRef = useRef<number | null>(null)
  const { weatherReport, status, errorMessage } = useWeatherForecast(submittedCity)

  const normalizedQuery = query.trim().toLowerCase()
  const visibleSearchHistory = normalizedQuery
    ? searchHistory.filter((item) =>
        item.toLowerCase().includes(normalizedQuery),
      )
    : searchHistory

  useEffect(() => {
    window.localStorage.setItem(
      LOCAL_STORAGE_TOKEN.HISTORY,
      JSON.stringify(searchHistory),
    )
  }, [searchHistory])

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!searchAreaRef.current?.contains(event.target as Node)) {
        setIsHistoryOpen(false)
      }
    }

    window.addEventListener('pointerdown', handlePointerDown)

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (clearHistoryTimeoutRef.current !== null) {
        window.clearTimeout(clearHistoryTimeoutRef.current)
      }

      if (clearHistoryIntervalRef.current !== null) {
        window.clearInterval(clearHistoryIntervalRef.current)
      }
    }
  }, [])

  function clearUndoTimers() {
    if (clearHistoryTimeoutRef.current !== null) {
      window.clearTimeout(clearHistoryTimeoutRef.current)
      clearHistoryTimeoutRef.current = null
    }

    if (clearHistoryIntervalRef.current !== null) {
      window.clearInterval(clearHistoryIntervalRef.current)
      clearHistoryIntervalRef.current = null
    }
  }

  function resetUndoState() {
    clearUndoTimers()
    setUndoHistory(null)
    setUndoProgress(0)
  }

  function rememberQuery(value: string) {
    const trimmedValue = value.trim()

    if (!trimmedValue) {
      return
    }

    resetUndoState()

    setSearchHistory((currentHistory) => {
      const nextHistory = currentHistory.filter(
        (item) => item.toLowerCase() !== trimmedValue.toLowerCase(),
      )

      return [trimmedValue, ...nextHistory].slice(0, HISTORY_SIZE)
    })
  }

  function submitCity(value: string) {
    const trimmedValue = value.trim()

    if (!trimmedValue) {
      return
    }

    setQuery(trimmedValue)
    setSubmittedCity(trimmedValue)
    setIsHistoryOpen(false)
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

  function handleHistoryDelete(value: string) {
    resetUndoState()

    setSearchHistory((currentHistory) =>
      currentHistory.filter((item) => item.toLowerCase() !== value.toLowerCase()),
    )
  }

  function handleClearHistory() {
    if (searchHistory.length === 0) {
      return
    }

    const historySnapshot = [...searchHistory]
    const startedAt = Date.now()

    clearUndoTimers()
    setUndoProgress(100)
    setUndoHistory(historySnapshot)
    setSearchHistory([])

    clearHistoryIntervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAt
      const nextProgress = Math.max(
        0,
        ((UNDO_CLEAR_DURATION_MS - elapsed) / UNDO_CLEAR_DURATION_MS) * 100,
      )

      setUndoProgress(nextProgress)
    }, 100)

    clearHistoryTimeoutRef.current = window.setTimeout(() => {
      clearUndoTimers()
      setUndoHistory(null)
      setUndoProgress(0)
    }, UNDO_CLEAR_DURATION_MS)
  }

  function handleUndoClearHistory() {
    if (!undoHistory) {
      return
    }

    setSearchHistory(undoHistory)
    resetUndoState()
  }

  return (
    <div className={appStyles.appShell}>
      <AppHeader
        query={query}
        isHistoryOpen={isHistoryOpen}
        searchHistory={searchHistory}
        visibleSearchHistory={visibleSearchHistory}
        searchAreaRef={searchAreaRef}
        onQueryChange={(value) => {
          setQuery(value)
          setIsHistoryOpen(true)
        }}
        onSearchFocus={() => setIsHistoryOpen(true)}
        onSearchSubmit={handleSearchSubmit}
        onHistorySelect={handleHistorySelect}
        onHistoryDelete={handleHistoryDelete}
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
            <SearchHistorySection
              searchHistory={searchHistory}
              canUndoClear={undoHistory !== null}
              undoProgress={undoProgress}
              onHistorySelect={handleHistorySelect}
              onHistoryDelete={handleHistoryDelete}
              onClearHistory={handleClearHistory}
              onUndoClear={handleUndoClearHistory}
            />
          </div>
        )}
      </main>
    </div>
  )
}

export default App

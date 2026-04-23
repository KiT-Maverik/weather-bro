import { useEffect, useRef, useState, type FormEvent } from 'react'
import useWeatherForecast from './api/useWeatherForecast'
import appStyles from './App.module.css'
import AppHeader from './components/AppHeader/AppHeader'
import ForecastSection from './components/ForecastSection/ForecastSection'
import HeroPanel from './components/HeroPanel/HeroPanel'
import NotesSection from './components/NotesSection/NotesSection'
import SearchHistorySection from './components/SearchHistorySection/SearchHistorySection'
import {
  getStoredSearchHistory,
  maxRememberedQueries,
  searchHistoryStorageKey,
} from './utils/searchHistory'

function App() {
  const [query, setQuery] = useState('')
  const [submittedCity, setSubmittedCity] = useState('')
  const [searchHistory, setSearchHistory] = useState<string[]>(getStoredSearchHistory)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const searchAreaRef = useRef<HTMLDivElement>(null)
  const { weatherReport, status, errorMessage } = useWeatherForecast(submittedCity)

  const normalizedQuery = query.trim().toLowerCase()
  const visibleSearchHistory = normalizedQuery
    ? searchHistory.filter((item) =>
        item.toLowerCase().includes(normalizedQuery),
      )
    : searchHistory

  useEffect(() => {
    window.localStorage.setItem(
      searchHistoryStorageKey,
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

  function rememberQuery(value: string) {
    const trimmedValue = value.trim()

    if (!trimmedValue) {
      return
    }

    setSearchHistory((currentHistory) => {
      const nextHistory = currentHistory.filter(
        (item) => item.toLowerCase() !== trimmedValue.toLowerCase(),
      )

      return [trimmedValue, ...nextHistory].slice(0, maxRememberedQueries)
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
    setSearchHistory((currentHistory) =>
      currentHistory.filter((item) => item.toLowerCase() !== value.toLowerCase()),
    )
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
        <HeroPanel
          searchHistoryCount={searchHistory.length}
          weatherReport={weatherReport}
          status={status}
        />
        <ForecastSection
          status={status}
          submittedCity={submittedCity}
          weatherReport={weatherReport}
          errorMessage={errorMessage}
        />
        <SearchHistorySection
          searchHistory={searchHistory}
          onHistorySelect={handleHistorySelect}
          onHistoryDelete={handleHistoryDelete}
        />
        <NotesSection />
      </main>
    </div>
  )
}

export default App

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAppSelector } from '../../config/store'
import useOpenForecast from '../../hooks/useOpenForecast'
import styles from './AppHeader.module.css'
import locale from './AppHeader.locale.ts'
import AppHeaderSearchForm from './AppHeaderSearchForm/AppHeaderSearchForm'
import SearchHistoryDropdown from './SearchHistoryDropdown/SearchHistoryDropdown.tsx'

function AppHeader() {
  const [searchParams] = useSearchParams()
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const [query, setQuery] = useState(searchParams.get('city')?.trim() ?? '')
  const openForecast = useOpenForecast()
  const searchAreaRef = useRef<HTMLDivElement>(null)
  const searchHistory = useAppSelector((state) => state.searchHistory.items)
  const cityFromUrl = searchParams.get('city')?.trim() ?? ''
  const normalizedQuery = query.trim().toLowerCase()
  const visibleSearchHistory = normalizedQuery
    ? searchHistory.filter((item) =>
        item.toLowerCase().includes(normalizedQuery),
      )
    : searchHistory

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
    setQuery(cityFromUrl)
  }, [cityFromUrl])

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsHistoryOpen(false)
    openForecast(query)
  }

  function handleHistorySelect(value: string) {
    setIsHistoryOpen(false)
    openForecast(value)
  }

  return (
    <header className={styles.appHeader}>
      <div className={styles.brandBlock}>
        <h1>{locale.title}</h1>
      </div>

      <div className={styles.searchArea} ref={searchAreaRef}>
        <AppHeaderSearchForm
          query={query}
          onQueryChange={setQuery}
          onSearchFocus={() => setIsHistoryOpen(true)}
          onSearchSubmit={handleSearchSubmit}
        />

        <SearchHistoryDropdown
          isVisible={isHistoryOpen && searchHistory.length > 0}
          visibleSearchHistory={visibleSearchHistory}
          onHistorySelect={handleHistorySelect}
        />
      </div>
    </header>
  )
}

export default AppHeader

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useAppSelector } from '../../config/store'
import styles from './AppHeader.module.css'
import locale from './AppHeader.locale.ts'
import AppHeaderSearchForm from './AppHeaderSearchForm/AppHeaderSearchForm'
import SearchHistoryDropdown from './SearchHistoryDropdown/SearchHistoryDropdown.tsx'

export type AppHeaderProps = {
  query: string
  onQueryChange: (value: string) => void
  onSearchSubmit: (event: FormEvent<HTMLFormElement>) => void
  onHistorySelect: (value: string) => void
}

function AppHeader({
  query,
  onQueryChange,
  onSearchSubmit,
  onHistorySelect,
}: AppHeaderProps) {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const searchAreaRef = useRef<HTMLDivElement>(null)
  const searchHistory = useAppSelector((state) => state.searchHistory.items)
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

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    setIsHistoryOpen(false)
    onSearchSubmit(event)
  }

  function handleHistorySelect(value: string) {
    setIsHistoryOpen(false)
    onHistorySelect(value)
  }

  return (
    <header className={styles.appHeader}>
      <div className={styles.brandBlock}>
        <h1>{locale.title}</h1>
      </div>

      <div className={styles.searchArea} ref={searchAreaRef}>
        <AppHeaderSearchForm
          query={query}
          onQueryChange={onQueryChange}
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

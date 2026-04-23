import styles from './AppHeader.module.css'
import locale from './AppHeader.locale.ts'
import AppHeaderSearchForm from './AppHeaderSearchForm/AppHeaderSearchForm'
import SearchHistoryDropdown from './SearchHistoryDropdown/SearchHistoryDropdown.tsx'
import type { FormEvent, RefObject } from 'react'

export type AppHeaderProps = {
  query: string
  isHistoryOpen: boolean
  searchHistory: string[]
  visibleSearchHistory: string[]
  searchAreaRef: RefObject<HTMLDivElement | null>
  onQueryChange: (value: string) => void
  onSearchFocus: () => void
  onSearchSubmit: (event: FormEvent<HTMLFormElement>) => void
  onHistorySelect: (value: string) => void
  onHistoryDelete: (value: string) => void
}

function AppHeader({
  query,
  isHistoryOpen,
  searchHistory,
  visibleSearchHistory,
  searchAreaRef,
  onQueryChange,
  onSearchFocus,
  onSearchSubmit,
  onHistorySelect,
  onHistoryDelete,
}: AppHeaderProps) {
  return (
    <header className={styles.appHeader}>
      <div className={styles.brandBlock}>
        <h1>{locale.title}</h1>
      </div>

      <div className={styles.searchArea} ref={searchAreaRef}>
        <AppHeaderSearchForm
          query={query}
          onQueryChange={onQueryChange}
          onSearchFocus={onSearchFocus}
          onSearchSubmit={onSearchSubmit}
        />

        <SearchHistoryDropdown
          isVisible={isHistoryOpen && searchHistory.length > 0}
          visibleSearchHistory={visibleSearchHistory}
          onHistorySelect={onHistorySelect}
          onHistoryDelete={onHistoryDelete}
        />
      </div>
    </header>
  )
}

export default AppHeader

import locale from './AppHeaderSearchForm.locale.ts'
import styles from './AppHeaderSearchForm.module.css'
import type { FormEvent } from 'react'

type AppHeaderSearchFormProps = {
  query: string
  onQueryChange: (value: string) => void
  onSearchFocus: () => void
  onSearchSubmit: (event: FormEvent<HTMLFormElement>) => void
}

function AppHeaderSearchForm({
  query,
  onQueryChange,
  onSearchFocus,
  onSearchSubmit,
}: AppHeaderSearchFormProps) {
  const isSubmitDisabled = query.trim().length === 0

  return (
    <form className={styles.searchBar} onSubmit={onSearchSubmit}>
      <label className={styles.searchInput} htmlFor="city-search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M10.5 4a6.5 6.5 0 1 0 4.04 11.6l4.43 4.42 1.41-1.41-4.42-4.43A6.5 6.5 0 0 0 10.5 4Zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z"
            fill="currentColor"
          />
        </svg>
        <input
          id="city-search"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          onFocus={onSearchFocus}
          placeholder={locale.searchPlaceholder}
        />
      </label>
      <button
        className={styles.submitButton}
        type="submit"
        disabled={isSubmitDisabled}
      >
        {locale.searchSubmit}
      </button>
    </form>
  )
}

export default AppHeaderSearchForm

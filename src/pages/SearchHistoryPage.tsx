import { useEffect } from 'react'
import SearchHistorySection from '../components/SearchHistorySection/SearchHistorySection'
import { page } from '../config/constants/pages.constants.ts'
import { createPageTitle } from '../utils/createPageTitle.util.ts'

type SearchHistoryPageProps = {
  onHistorySelect: (value: string) => void
}

function SearchHistoryPage({ onHistorySelect }: SearchHistoryPageProps) {
  useEffect(() => {
    document.title = createPageTitle(page.history.title)
  }, [])

  return (
    <div role="tabpanel" id="history-panel" aria-labelledby="history-link">
      <SearchHistorySection onHistorySelect={onHistorySelect} />
    </div>
  )
}

export default SearchHistoryPage

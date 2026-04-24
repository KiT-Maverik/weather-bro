import { useEffect } from 'react'
import SearchHistorySection from '../components/SearchHistorySection/SearchHistorySection'
import { page } from '../config/constants/pages.constants.ts'
import { createPageTitle } from '../utils/createPageTitle.util.ts'

function SearchHistoryPage() {
  useEffect(() => {
    document.title = createPageTitle(page.history.title)
  }, [])

  return (
    <div role="tabpanel" id="history-panel" aria-labelledby="history-link">
      <SearchHistorySection />
    </div>
  )
}

export default SearchHistoryPage

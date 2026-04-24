import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { readSearchHistory } from './config/store'
import { syncSearchHistoryPersistence } from './config/store/search-history/searchHistory.persistence'
import { store } from './config/store/store'
import { getStoredSearchHistory } from './utils/searchHistory'

store.dispatch(readSearchHistory(getStoredSearchHistory()))
syncSearchHistoryPersistence(store)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </StrictMode>,
)

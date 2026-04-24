import { NavLink, Route, Routes } from 'react-router-dom'
import appStyles from './App.module.css'
import AppHeader from './components/AppHeader/AppHeader'
import ForecastPage from './pages/ForecastPage'
import SearchHistoryPage from './pages/SearchHistoryPage'
import { page } from './config/constants/pages.constants.ts'

function App() {
  const forecastHref = page.forecast.href()
  const historyHref = page.history.href

  return (
    <div className={appStyles.appShell}>
      <AppHeader />

      <main className={appStyles.content}>
        <nav className={appStyles.tabs} aria-label="Weather sections">
          <NavLink
            to={forecastHref}
            end
            id="forecast-link"
            className={({ isActive }) =>
              `${appStyles.tabButton} ${isActive ? appStyles.tabButtonActive : ''}`
            }
          >
            Forecast
          </NavLink>
          <NavLink
            to={historyHref}
            id="history-link"
            className={({ isActive }) =>
              `${appStyles.tabButton} ${isActive ? appStyles.tabButtonActive : ''}`
            }
          >
            Search history
          </NavLink>
        </nav>

        <div className={appStyles.tabPanel}>
          <Routes>
            <Route
              path={forecastHref}
              element={<ForecastPage />}
            />
            <Route path={historyHref} element={<SearchHistoryPage />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

export default App

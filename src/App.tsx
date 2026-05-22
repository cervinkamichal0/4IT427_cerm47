import { Route, Routes } from 'react-router-dom'
import { NavBar } from './Components/NavBar'
import { AddFilmPage } from './pages/AddFilmPage'
import { WatchlistPage } from './pages/WatchlistPage'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.appRoot}>
      <div className={styles.appContainer}>
        <NavBar />
        <Routes>
          <Route path="/" element={<WatchlistPage />} />
          <Route path="/form" element={<AddFilmPage />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
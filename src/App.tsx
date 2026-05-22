import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { NavBar } from './Components/NavBar'
import { AddFilmPage } from './pages/AddFilmPage'
import { WatchlistPage } from './pages/WatchlistPage'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50 to-emerald-50">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6">
          <NavBar />
          <Routes>
            <Route path="/" element={<WatchlistPage />} />
            <Route path="/form" element={<AddFilmPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
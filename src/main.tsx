import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { WatchlistProvider } from './context/WatchlistContext.tsx'
import type { Film } from './types/film.types.ts'
import { BrowserRouter } from 'react-router-dom'

const initialFilms: Film[] = [
  {
    id: '1',
    title: 'The Shawshank Redemption',
    year: 1994,
    genre: 'Drama',
    rating: 9.3,
    watched: false
  },
  {
    id: '2',
    title: 'The Godfather',
    year: 1972,
    genre: 'Crime',
    rating: 9.2,
    watched: true
  },
  {
    id: '3',
    title: 'The Dark Knight',
    year: 2008,
    genre: 'Action',
    rating: 9.0,
    watched: false
  }
]

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <WatchlistProvider initialFilms={initialFilms}>
        <App />
      </WatchlistProvider>
    </BrowserRouter>
  </StrictMode>
)



import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { Film } from '@/types/film.types'

type WatchlistContextValue = {
  films: Film[]
  addFilm: (film: Omit<Film, 'id'>) => void
  removeFilm: (id: string) => void
  toggleWatched: (id: string) => void
  markAllAsWatched: () => void
}

const WatchlistContext = createContext<WatchlistContextValue | undefined>(
  undefined
)

const getWatchedTitle = (films: Film[]) => {
  const watchedCount = films.filter((film) => film.watched).length
  const totalCount = films.length
  return `Watchlist (${watchedCount} / ${totalCount} zhlédnuto)`
}

type WatchlistProviderProps = {
  children: React.ReactNode
  initialFilms?: Film[]
}

export const WatchlistProvider = ({
  children,
  initialFilms = []
}: WatchlistProviderProps) => {
  const [films, setFilms] = useState<Film[]>(initialFilms)

  useEffect(() => {
    if (films.length === 0 && initialFilms.length > 0) {
      setFilms(initialFilms)
    }
  }, [films.length, initialFilms])

  const addFilm = (film: Omit<Film, 'id'>) => {
    const newFilm: Film = {
      ...film,
      id: Date.now().toString()
    }
    setFilms((prevFilms) => [...prevFilms, newFilm])
  }

  const removeFilm = (id: string) => {
    setFilms((prevFilms) => prevFilms.filter((film) => film.id !== id))
  }

  const toggleWatched = (id: string) => {
    setFilms((prevFilms) =>
      prevFilms.map((film) =>
        film.id === id
          ? { ...film, watched: !film.watched }
          : film
      )
    )
  }

  const markAllAsWatched = () => {
    setFilms((prevFilms) =>
      prevFilms.map((film) =>
        film.watched ? film : { ...film, watched: true }
      )
    )
  }

  useEffect(() => {
    document.title = getWatchedTitle(films)
  }, [films])

  const value = useMemo(
    () => ({ films, addFilm, removeFilm, toggleWatched, markAllAsWatched }),
    [films]
  )

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  )
}

export const useWatchlist = () => {
  const context = useContext(WatchlistContext)
  if (!context) {
    throw new Error(
      'useWatchlist must be used within a WatchlistProvider'
    )
  }
  return context
}

export default WatchlistContext
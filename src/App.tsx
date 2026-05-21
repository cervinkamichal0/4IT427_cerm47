import FilmCard from './Components/FilmCard'
import type { Film } from '@/types/film.types'
import useWatchList from './hooks/useWatchList'

function App() {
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

  const { films, toggleWatched, markAllAsWatched } = useWatchList(initialFilms)

  return (
    <>
      {films.map((film) => (
        <FilmCard
          key={film.id}
          {...film}
          onToggleWatched={toggleWatched}
        />
      ))}
      <button onClick={markAllAsWatched}>Toggle all watched</button>
    </>
  )
}

export default App
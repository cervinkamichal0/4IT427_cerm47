import { AddFilmForm } from './Components/AddFilmForm'
import FilmCard from './Components/FilmCard'
import { useWatchlist } from './context/WatchlistContext'

function App() {
  const { films, toggleWatched, markAllAsWatched, removeFilm } = useWatchlist()

  return (
    <>
      {films.map((film) => (
        <FilmCard
          key={film.id}
          {...film}
          onToggleWatched={toggleWatched}
          removeFilm={removeFilm}
        />
      ))}
      <button onClick={markAllAsWatched}>Toggle all watched</button>
      <AddFilmForm />
    </>
  )
}

export default App
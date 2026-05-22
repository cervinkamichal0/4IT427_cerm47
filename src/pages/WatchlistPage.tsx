import FilmCard from '../Components/FilmCard'
import { useWatchlist } from '../context/WatchlistContext'
import styles from '../App.module.css'

export function WatchlistPage() {
  const { films, toggleWatched, markAllAsWatched, removeFilm } = useWatchlist()

  return (
    <>
      <header className={styles.watchlistHeader}>
        <div>
          <h1 className={styles.watchlistTitle}>Watchlist</h1>
          <p className={styles.watchlistSubtitle}>Track your films and progress.</p>
        </div>
        <button
          onClick={markAllAsWatched}
          className={styles.watchlistAction}
        >
          Toggle all watched
        </button>
      </header>
      <div className={styles.filmGrid}>
        {films.map((film) => (
          <FilmCard
            key={film.id}
            {...film}
            onToggleWatched={toggleWatched}
            removeFilm={removeFilm}
          />
        ))}
      </div>
    </>
  )
}

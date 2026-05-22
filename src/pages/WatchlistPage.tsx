import FilmCard from '../Components/FilmCard'
import { useWatchlist } from '../context/WatchlistContext'

export function WatchlistPage() {
  const { films, toggleWatched, markAllAsWatched, removeFilm } = useWatchlist()

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white/70 px-6 py-4 shadow-sm backdrop-blur">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Watchlist</h1>
          <p className="text-sm text-slate-500">Track your films and progress.</p>
        </div>
        <button
          onClick={markAllAsWatched}
          className="inline-flex items-center rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
        >
          Toggle all watched
        </button>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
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

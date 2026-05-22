import { AddFilmForm } from './Components/AddFilmForm'
import FilmCard from './Components/FilmCard'
import { useWatchlist } from './context/WatchlistContext'

function App() {
  const { films, toggleWatched, markAllAsWatched, removeFilm } = useWatchlist()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50 to-emerald-50">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6">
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
        <div className="flex justify-center rounded-2xl bg-gradient-to-r from-slate-900/5 via-sky-900/5 to-emerald-900/5 p-1">
          <AddFilmForm />
        </div>
      </div>
    </div>
  )
}

export default App
import { NavLink } from 'react-router-dom'

export function NavBar() {
  return (
    <nav className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 shadow-sm backdrop-blur">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive
            ? 'bg-slate-900 text-white'
            : 'text-slate-700 hover:bg-slate-900/10'
          }`
        }
      >
        Muj watchlist
      </NavLink>
      <NavLink
        to="/form"
        className={({ isActive }) =>
          `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive
            ? 'bg-slate-900 text-white'
            : 'text-slate-700 hover:bg-slate-900/10'
          }`
        }
      >
        Pridat film
      </NavLink>
    </nav>
  )
}

import { NavLink } from 'react-router-dom'
import styles from '../App.module.css'

export function NavBar() {
  return (
    <nav className={styles.navBar}>
      <NavLink
        to="/"
        className={({ isActive }) =>
          `${styles.navLink} ${isActive ? styles.navLinkActive : styles.navLinkInactive}`
        }
      >
        Muj watchlist
      </NavLink>
      <NavLink
        to="/form"
        className={({ isActive }) =>
          `${styles.navLink} ${isActive ? styles.navLinkActive : styles.navLinkInactive}`
        }
      >
        Pridat film
      </NavLink>
    </nav>
  )
}

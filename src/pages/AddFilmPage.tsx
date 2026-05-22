import { AddFilmForm } from '../Components/AddFilmForm'
import styles from '../App.module.css'

export function AddFilmPage() {
  return (
    <div className={styles.addFilmWrapper}>
      <AddFilmForm />
    </div>
  )
}

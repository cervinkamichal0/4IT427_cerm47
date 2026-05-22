
import styles from '../App.module.css';

export interface FilmCardProps {
  id: string;
  title: string;
  year: number;
  genre: string;
  rating: number;
  watched: boolean;
  onToggleWatched: (id: string) => void;
  removeFilm: (id: string) => void;
}

function FilmCard({
  id,
  title,
  year,
  genre,
  rating,
  watched,
  onToggleWatched,
  removeFilm
}: FilmCardProps) {
  return (
    <div className={styles.filmCard}>
      <div className={styles.filmCardHeader}>
        <div>
          <h2 className={styles.filmCardTitle}>{title}</h2>
          <p className={styles.filmCardMeta}>
            {year} • {genre}
          </p>
        </div>
        <span className={styles.filmCardRating}>
          {rating}/10
        </span>
      </div>
      <div className={styles.filmCardActions}>
        <button
          onClick={() => onToggleWatched(id)}
          className={styles.filmCardToggle}
        >
          Změnit stav zhlédnutí
        </button>
        <button
          onClick={() => removeFilm(id)}
          className={styles.filmCardRemove}
        >
          Odebrat
        </button>
        {watched ? (
          <span className={styles.filmCardWatched}>
            ✓ Zhlédnuto
          </span>
        ) : null}
      </div>
    </div>
  );
}

export default FilmCard;
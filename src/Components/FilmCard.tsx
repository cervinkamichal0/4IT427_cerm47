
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
    <div className="border">
      <h2>{title}</h2>
      <p>{year}</p>
      <p>{genre}</p>
      <p>{rating}</p>
      <button onClick={() => onToggleWatched(id)}>Změnit stav zhlédnutí</button>
      <button onClick={() => removeFilm(id)}>Odebrat</button>
      <p>{watched ? "✓ Zhlédnuto" : ""}</p>
    </div>
  );
}

export default FilmCard;
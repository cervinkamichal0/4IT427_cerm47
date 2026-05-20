import { useState } from 'react'

import FilmCard, { type FilmCardProps } from './Components/FilmCard'

const handleToggleWatched = (id: string) => {
  console.log(`Měním stav zhlédnutí pro film s ID: ${id}`);
};


const films: FilmCardProps[] = [
  {
    id: '1',
    title: 'The Shawshank Redemption',
    year: 1994,
    genre: 'Drama',
    rating: 9.3,
    watched: false,
    onToggleWatched: handleToggleWatched
  },
  {
    id: '2',
    title: 'The Godfather',
    year: 1972,
    genre: 'Crime',
    rating: 9.2,
    watched: true,
    onToggleWatched: handleToggleWatched

  },
  {
    id: '3',
    title: 'The Dark Knight',
    year: 2008,
    genre: 'Action',
    rating: 9.0,
    watched: false,
    onToggleWatched: handleToggleWatched

  },
]
function App() {
  return (
    <>
      {films.map((film) => (
        <FilmCard
          key={film.id}
          {...film}
        />
      ))}
    </>
  )
}

export default App
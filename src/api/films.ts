import type { Film } from '../types/film.types'

export const filmsQueryKey = ['films'] as const

export const fetchFilms = async (): Promise<Film[]> => {
  const response = await fetch('/films.json')
  if (!response.ok) {
    throw new Error('Failed to load films')
  }
  return response.json()
}

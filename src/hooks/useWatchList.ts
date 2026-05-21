import { useEffect, useState } from 'react'

export type Film = {
	id: string
	title: string
	year: number
	genre: string
	rating: number
	watched: boolean
}

type UseWatchListResult = {
	films: Film[]
	toggleWatched: (id: string) => void
	markAllAsWatched: () => void
}

const getWatchedTitle = (films: Film[]) => {
	const watchedCount = films.filter((film) => film.watched).length
	const totalCount = films.length
	return `Watchlist (${watchedCount} / ${totalCount} zhlédnuto)`
}

const useWatchList = (initialFilms: Film[]): UseWatchListResult => {
	const [films, setFilms] = useState<Film[]>(initialFilms)

	const toggleWatched = (id: string) => {
		setFilms((prevFilms) =>
			prevFilms.map((film) =>
				film.id === id
					? { ...film, watched: !film.watched }
					: film
			)
		)
	}

	const markAllAsWatched = () => {
		setFilms((prevFilms) =>
			prevFilms.map((film) =>
				film.watched ? film : { ...film, watched: true }
			)
		)
	}

	useEffect(() => {
		document.title = getWatchedTitle(films)
	}, [films])

	return { films, toggleWatched, markAllAsWatched }
}

export default useWatchList

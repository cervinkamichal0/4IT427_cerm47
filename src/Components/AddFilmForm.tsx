
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useWatchlist } from '../context/WatchlistContext';
import { useNavigate } from 'react-router-dom';

const AddFilmSchema = z.object({
  title: z.string().min(1, 'Titulek je povinný'),
  year: z.number().min(1888, 'Neplatný rok'),
  genre: z.string().min(2, 'Žánr musí mít alespoň 2 znaky'),
  rating: z.number().min(0).max(10, 'Hodnocení musí být mezi 0 a 10'),
});

export type AddFilmForm = z.infer<typeof AddFilmSchema>;

export function AddFilmForm() {
  const { addFilm } = useWatchlist();
  const inputBaseClassName =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200';
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddFilmForm>({
    resolver: zodResolver(AddFilmSchema),
  });

  function onValid(data: AddFilmForm) {
    console.log('Valid data:', data);
    addFilm({
      id: crypto.randomUUID(),
      watched: false,
      ...data,
    });
    navigate('/');
  }

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Add Film</h2>
          <p className="text-sm text-slate-500">Fill in details to add a new film.</p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="title">
            Title
          </label>
          <input
            id="title"
            type="text"
            placeholder="Inception"
            className={inputBaseClassName}
            {...register('title')}
          />
          {errors.title?.message ? (
            <p className="text-xs text-rose-600">{errors.title.message}</p>
          ) : null}
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="year">
            Year
          </label>
          <input
            id="year"
            type="number"
            placeholder="2010"
            className={inputBaseClassName}
            {...register('year', { valueAsNumber: true })}
          />
          {errors.year?.message ? (
            <p className="text-xs text-rose-600">{errors.year.message}</p>
          ) : null}
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="genre">
            Genre
          </label>
          <input
            id="genre"
            type="text"
            placeholder="Sci-fi"
            className={inputBaseClassName}
            {...register('genre')}
          />
          {errors.genre?.message ? (
            <p className="text-xs text-rose-600">{errors.genre.message}</p>
          ) : null}
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="rating">
            Rating
          </label>
          <input
            id="rating"
            type="number"
            placeholder="8.8"
            className={inputBaseClassName}
            {...register('rating', { valueAsNumber: true })}
          />
          {errors.rating?.message ? (
            <p className="text-xs text-rose-600">{errors.rating.message}</p>
          ) : null}
        </div>
      </div>
      <div className="mt-6 flex items-center justify-end">
        <button
          type="submit"
          className="inline-flex items-center rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
        >
          Add Film
        </button>
      </div>
    </form>
  );
}
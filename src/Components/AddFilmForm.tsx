
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useWatchlist } from '../context/WatchlistContext';

const AddFilmSchema = z.object({
  title: z.string().min(1, 'Titulek je povinný'),
  year: z.number().min(1888, 'Neplatný rok'),
  genre: z.string().min(2, 'Žánr musí mít alespoň 2 znaky'),
  rating: z.number().min(0).max(10, 'Hodnocení musí být mezi 0 a 10'),
});

export type AddFilmForm = z.infer<typeof AddFilmSchema>;

export function AddFilmForm() {
  const { addFilm } = useWatchlist();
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
  }

  return (
    <form onSubmit={handleSubmit(onValid)}>
      <h2>Add Film Form</h2>
      <input type="text" placeholder="Title" {...register('title')} />
      <input type="number" placeholder="Year" {...register('year', { valueAsNumber: true })} />
      <input type="text" placeholder="Genre" {...register('genre')} />
      <input type="number" placeholder="Rating" {...register('rating', { valueAsNumber: true })} />
      <button type="submit">Add Film</button>
    </form>
  );
}
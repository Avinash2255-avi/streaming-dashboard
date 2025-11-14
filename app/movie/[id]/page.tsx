import { fetchMovieById } from '../../../lib/tmdb'
import Image from 'next/image'
import AddToListButton from '../../../components/AddToListButton'
import { Movie } from '../../../types/movie'

export default async function MoviePage({ params }: { params: { id: string } }) {
  const data: Movie = await fetchMovieById(params.id)

  const poster = data.poster_path
    ? `https://image.tmdb.org/t/p/w500${data.poster_path}`
    : '';

  const movieShort = {
    id: data.id,
    title: data.title ?? null,
    name: data.name ?? null,
    poster_path: data.poster_path ?? null,
  };

  return (
    <div className="py-6">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-1/3">
          {poster ? (
            <Image
              src={poster}
              alt={data.title || data.name || "Poster"}
              width={400}
              height={600}
              style={{ objectFit: 'cover' }}
            />
          ) : (
            <div className="w-full h-96 bg-gray-700" />
          )}
        </div>

        <div className="flex-1">
          <h1 className="text-2xl font-bold">{data.title || data.name}</h1>
          <p className="mt-4">{data.overview}</p>

          <AddToListButton movie={movieShort} />
        </div>
      </div>
    </div>
  )
}

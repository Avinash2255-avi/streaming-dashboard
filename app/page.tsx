
import { fetchPopular, fetchNowPlaying, fetchTopRated } from '../lib/tmdb'
import HeroBanner from '../components/HeroBanner'
import MovieRow from '../components/MovieRow'
import { Movie } from '../types/movie'

export default async function Home() {
  const [popularData, nowData, topData] = await Promise.all([
    fetchPopular(),
    fetchNowPlaying(),
    fetchTopRated()
  ])

  const popular: Movie[] = popularData.results ?? []
  const nowPlaying: Movie[] = nowData.results ?? []
  const topRated: Movie[] = topData.results ?? []

  return (
    <div>
      <HeroBanner movie={popular[0] ?? null} />
      <MovieRow movies={popular} categoryTitle="Popular" />
      <MovieRow movies={nowPlaying} categoryTitle="Now Playing" />
      <MovieRow movies={topRated} categoryTitle="Top Rated" />
    </div>
  )
}

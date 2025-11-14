'use client';
import React from 'react'
import { Movie } from '../types/movie'
import MovieCard from './MovieCard'

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[]; categoryTitle: string }) {
  return (
    <section className="mb-6">
      <h3 className="text-lg font-semibold mb-2">{categoryTitle}</h3>
      <div className="flex gap-3 overflow-x-auto py-2">
        {movies.map((m) => <MovieCard key={m.id} movie={m} />)}
      </div>
    </section>
  )
}

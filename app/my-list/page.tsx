'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

type MovieShort = { id: number; title?: string | null; poster_path?: string | null; };
const STORAGE_KEY = 'my_list';

function readList(): MovieShort[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function MyListPage() {
  const [list, setList] = useState<MovieShort[]>([]);

  useEffect(() => {
    setList(readList());
    function onStorage() { setList(readList()); }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  if (list.length === 0) {
    return <div className="text-white py-8">No items in your list yet.</div>;
  }

  return (
    <div className="py-8">
      <h2 className="text-2xl font-bold mb-4">My List</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {list.map(m => (
          <div key={m.id} className="bg-gray-800 p-2 rounded">
            {m.poster_path ? (
              <Image
                src={`https://image.tmdb.org/t/p/w342${m.poster_path}`}
                alt={m.title ?? 'Poster'}
                width={200}
                height={300}
                style={{ objectFit: 'cover' }}
              />
            ) : (
              <div className="w-full h-48 bg-gray-700 flex items-center justify-center">No image</div>
            )}
            <h3 className="mt-2 text-sm">{m.title}</h3>
            <div className="mt-2 flex gap-2">
              <Link href={`/movie/${m.id}`} className="text-sm underline">View</Link>
              <button onClick={() => {
                const updated = list.filter(x => x.id !== m.id);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
                setList(updated);
              }} className="text-sm ml-auto text-red-400">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

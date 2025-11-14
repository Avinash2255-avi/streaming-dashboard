'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';

type MovieShort = {
  id: number;
  title?: string | null;
  name?: string | null;
  poster_path?: string | null;
};

const STORAGE_KEY = 'my_list';

function readList(): MovieShort[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeList(list: MovieShort[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore quota errors
  }
}

export default function AddToListButton({ movie }: { movie: MovieShort }) {
  const [inList, setInList] = useState(false);

  useEffect(() => {
    const list = readList();
    setInList(list.some((m) => m.id === movie.id));
  }, [movie.id]);

  function handleToggle() {
    const list = readList();
    const exists = list.some((m) => m.id === movie.id);

    if (exists) {
      const updated = list.filter((m) => m.id !== movie.id);
      writeList(updated);
      setInList(false);
    } else {
      const toSave: MovieShort = {
        id: movie.id,
        title: movie.title ?? movie.name ?? 'Untitled',
        poster_path: movie.poster_path ?? null,
      };
      list.push(toSave);
      writeList(list);
      setInList(true);
    }

    // Optional: dispatch a storage event so other tabs/components update
    window.dispatchEvent(new Event('storage'));
  }

  return (
    <div className="mt-6">
      <button
        onClick={handleToggle}
        className={`px-4 py-2 rounded-md font-medium transition ${
          inList ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
        }`}
        aria-pressed={inList}
      >
        {inList ? 'Remove from My List' : 'Add to My List'}
      </button>
    </div>
  );
}

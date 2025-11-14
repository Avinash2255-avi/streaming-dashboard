'use client'
import Link from 'next/link'
import React from 'react'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-black/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <Link href="/" className="text-2xl font-bold">StoryBit</Link>
        <nav className="flex gap-4">
          <Link href="/">Home</Link>
          <Link href="/my-list">My List</Link>
        </nav>
      </div>
    </header>
  )
}

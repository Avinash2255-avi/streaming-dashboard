import './globals.css'
import React from 'react'
import Header from '../components/Header'

export const metadata = {
  title: 'Streaming Dashboard',
  description: 'Minimal streaming dashboard scaffold'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white">
        <Header />
        <main className="pt-20 max-w-7xl mx-auto px-4">
          {children}
        </main>
      </body>
    </html>
  )
}

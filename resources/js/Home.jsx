import React from 'react'
import Navbar from './components/Navbar'


export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="flex items-center justify-center h-[80vh]">
        <h1 className="text-4xl font-bold">
          Hi, I'm <span className="text-blue-400">Regitha</span> 👋
        </h1>
      </section>
    </div>
  )
}
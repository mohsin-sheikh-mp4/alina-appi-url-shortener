'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import localFont from 'next/font/local'

const font = localFont({
  src: '../public/StackSansNotch-Light.ttf',
  variable: '--font-stack-sans',
})

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // Tracks cursor position for interactive spotlight layer
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e
    setMousePos({ x: clientX, y: clientY })
  }

  return (
    <main
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 text-white overflow-hidden flex flex-col justify-between selection:bg-purple-500 selection:text-white"
    >
      {/* Dynamic Interactive Mouse-Follow Radial Gradient */}
      <div
        className="pointer-events-none fixed -inset-px transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(168, 85, 247, 0.25), transparent 80%)`,
        }}
      />

      {/* Decorative Gradient Glow Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Hero Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-24 my-auto flex flex-col items-center text-center gap-8">
        
        {/* Subtle Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-400/30 bg-purple-500/10 text-purple-200 text-xs font-semibold backdrop-blur-md">
          <span>✨ Fast, Simple & Anonymous</span>
        </div>

        {/* Heading with Gradient Text Accent */}
        <h1 className={`text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl leading-tight ${font.className}`}>
          The Best{' '}
          <span className="bg-gradient-to-r from-purple-300 via-indigo-200 to-pink-300 bg-clip-text text-transparent">
            URL Shortener
          </span>{' '}
          in the Market
        </h1>

        {/* Body Text */}
        <p className="max-w-2xl text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
          We are the most straightforward URL shortener in the world. Most URL shorteners track you or require your personal details. We understand your privacy needs, so we built one that just works.
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-4 pt-4">
          <Link href="/shorten">
            <button className="px-8 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-purple-900/40 hover:shadow-purple-600/50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
              Try Now
            </button>
          </Link>
          <a
            href="#about-section"
            className="px-8 py-3.5 bg-slate-900/60 hover:bg-slate-800/80 border border-purple-500/30 hover:border-purple-400/50 text-slate-200 font-semibold rounded-xl hover:-translate-y-0.5 transition-all duration-200 backdrop-blur-md"
          >
            Learn More ↓
          </a>
        </div>
      </section>

      {/* Scrollable Features Section with Glassmorphism Gradient */}
      <section
        id="about-section"
        className="relative z-10 border-t border-purple-500/20 bg-gradient-to-b from-slate-950/40 to-slate-950/80 backdrop-blur-md py-20 px-6"
      >
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-purple-500/20 hover:border-purple-400/50 hover:bg-slate-900/60 hover:scale-[1.02] transition-all duration-300 shadow-xl">
            <h2 className="text-xl font-bold mb-2 text-purple-200">No Login Needed</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Create shorten links instantly without registering or sharing your email address.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/40 border border-purple-500/20 hover:border-purple-400/50 hover:bg-slate-900/60 hover:scale-[1.02] transition-all duration-300 shadow-xl">
            <h2 className="text-xl font-bold mb-2 text-purple-200">Zero Tracking</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              We don't sell user data or log personal info. Simple, private redirection.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/40 border border-purple-500/20 hover:border-purple-400/50 hover:bg-slate-900/60 hover:scale-[1.02] transition-all duration-300 shadow-xl">
            <h2 className="text-xl font-bold mb-2 text-purple-200">Fast & Reliable</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              High-speed edge network infrastructure ensures your links open instantly without delay.
            </p>
          </div>

        </div>
      </section>
    </main>
  )
}
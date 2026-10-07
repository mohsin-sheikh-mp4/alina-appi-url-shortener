'use client'

import React, { useState } from 'react'
import Link from 'next/link'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-slate-900/80 border-b border-slate-800 text-white transition-all duration-300">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center shrink-0">
          <Link href="/" className="group flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center font-black text-lg shadow-lg shadow-purple-500/30 group-hover:scale-105 transition-transform duration-200">
              ⚡
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent group-hover:to-indigo-300 transition-all">
              URL Shortener
            </span>
          </Link>
        </div>

        {/* Right Section: Nav Links + Try Now Button on the far right */}
        <div className="hidden md:flex items-center gap-8 ml-auto">
          {/* Nav Links in order: Home, About, Shorten, Contact Us */}
          <ul className="flex items-center gap-8 text-sm font-medium text-slate-300">
            <li>
              <Link href="/" className="hover:text-purple-400 transition-colors duration-200 py-1 relative group">
                Home
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-purple-400 transition-colors duration-200 py-1 relative group">
                About
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
              </Link>
            </li>
            <li>
              <Link href="/shorten" className="hover:text-purple-400 transition-colors duration-200 py-1 relative group">
                Shorten
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-purple-400 transition-colors duration-200 py-1 relative group">
                Contact Us
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
              </Link>
            </li>
          </ul>

          {/* Extreme Right CTA Button */}
          <Link href="/shorten">
            <button className="relative inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-white transition-all duration-300 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full shadow-md shadow-purple-500/20 hover:shadow-lg hover:shadow-purple-500/40 hover:scale-105 active:scale-95 focus:outline-none">
              Try Now
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-300 hover:text-white focus:outline-none p-2 rounded-lg bg-slate-800/50 border border-slate-700/50"
            aria-label="Toggle Menu"
          >
            <svg
              className="w-6 h-6 transition-transform duration-200"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900/95 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3 transition-all duration-300 animate-fadeIn">
          <ul className="flex flex-col gap-3 font-medium text-slate-300">
            <li>
              <Link 
                href="/" 
                onClick={() => setIsOpen(false)}
                className="block py-2 px-3 rounded-lg hover:bg-slate-800 hover:text-purple-400 transition-colors"
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                href="/about" 
                onClick={() => setIsOpen(false)}
                className="block py-2 px-3 rounded-lg hover:bg-slate-800 hover:text-purple-400 transition-colors"
              >
                About
              </Link>
            </li>
            <li>
              <Link 
                href="/shorten" 
                onClick={() => setIsOpen(false)}
                className="block py-2 px-3 rounded-lg hover:bg-slate-800 hover:text-purple-400 transition-colors"
              >
                Shorten
              </Link>
            </li>
            <li>
              <Link 
                href="/contact" 
                onClick={() => setIsOpen(false)}
                className="block py-2 px-3 rounded-lg hover:bg-slate-800 hover:text-purple-400 transition-colors"
              >
                Contact Us
              </Link>
            </li>
          </ul>
          <div className="pt-2">
            <Link href="/shorten" onClick={() => setIsOpen(false)}>
              <button className="w-full py-2.5 text-center font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg shadow-md shadow-purple-500/20 active:scale-95 transition-transform">
                Try Now
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
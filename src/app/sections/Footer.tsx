"use client";

import React from 'react'
import { FaArrowUp } from 'react-icons/fa'
import { scrollToId } from '../utils/navigation'

const Footer = () => {
  return (
    <footer className="border-t border-line bg-bg/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted md:flex-row md:px-8">
        <p>
          © {new Date().getFullYear()} <span className="font-zen-dots text-gradient">Crislane Josh Eugenio</span>
        </p>
        <p className="font-mono text-xs">Built with Next.js, Tailwind CSS & Motion</p>
        <button
          onClick={() => scrollToId('home')}
          className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 transition hover:border-line-strong hover:text-fg cursor-pointer"
        >
          Back to top
          <FaArrowUp className="transition-transform group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  )
}

export default Footer

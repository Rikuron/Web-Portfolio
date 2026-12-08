"use client";

import React from 'react'
import { FaArrowUp } from 'react-icons/fa'
import { scrollToId } from '../utils/navigation'
import { SHEET_COUNT, sheetNo } from '../components/SectionHeading'

const year = new Date().getFullYear();

const Cell = ({ label, children, className = '' }: { label: string; children: React.ReactNode; className?: string }) => (
  <div className={`bg-bg px-4 py-3 ${className}`}>
    <p className="mb-1 text-[10px] text-[var(--bp-ink)]">{label}</p>
    <div className="text-fg">{children}</div>
  </div>
);

// The footer is the drawing set's title block: 1px rules come from the gap showing the ink-coloured grid behind the cells
const Footer = () => {
  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 md:px-8">
      <div className="grid gap-px border border-[var(--bp-ink)] bg-[var(--bp-ink)] font-mono text-[11px] uppercase tracking-[0.15em] md:grid-cols-[1.6fr_1fr_1fr_auto]">
        <Cell label="Project" className="md:row-span-2">
          <p className="text-gradient font-zen-dots text-lg normal-case tracking-normal md:text-xl">Crislane Josh Eugenio</p>
          <p className="mt-1 text-muted">Portfolio · © {year}</p>
        </Cell>
        <Cell label="Drawn by">C.J. Eugenio</Cell>
        <Cell label="Sheets">01 – {sheetNo(SHEET_COUNT)}</Cell>
        <div className="bg-bg md:row-span-2">
          <button
            onClick={() => scrollToId('home')}
            className="group flex h-full w-full items-center justify-center gap-2 px-6 py-4 uppercase text-muted transition-colors hover:bg-card hover:text-fg cursor-pointer"
          >
            Back to top
            <FaArrowUp className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
        <Cell label="Rev.">{year}</Cell>
        <Cell label="Built with"><span className="normal-case tracking-normal">Next.js · Tailwind CSS · Motion</span></Cell>
      </div>
    </footer>
  )
}

export default Footer

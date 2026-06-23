'use client'

import { ReactNode } from 'react'

export function WireframeDivider({ children }: { children?: ReactNode }) {
  return (
    <div className="relative flex items-center justify-center py-16 overflow-hidden">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>
      <div className="relative flex items-center gap-8 bg-black px-8">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gold/30">
          <rect x="1" y="1" width="22" height="22" stroke="currentColor" strokeWidth="0.5" />
          <rect x="4" y="4" width="16" height="16" stroke="currentColor" strokeWidth="0.5" />
          <rect x="7" y="7" width="10" height="10" stroke="currentColor" strokeWidth="0.5" />
          <line x1="1" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="0.3" />
          <line x1="12" y1="1" x2="12" y2="23" stroke="currentColor" strokeWidth="0.3" />
        </svg>
        {children && (
          <span className="text-gold/40 text-xs tracking-[0.4em] uppercase font-serif">{children}</span>
        )}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gold/30">
          <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="0.5" />
          <line x1="12" y1="1" x2="12" y2="23" stroke="currentColor" strokeWidth="0.3" />
          <line x1="1" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="0.3" />
        </svg>
      </div>
    </div>
  )
}
'use client'

import { useEffect } from 'react'

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Page error:', error)
  }, [error])

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="w-16 h-16 mx-auto mb-6 border-2 border-gold/30 rounded-full flex items-center justify-center">
          <span className="text-gold text-2xl">!</span>
        </div>
        <h1 className="text-2xl font-serif text-white mb-4 tracking-wide">Something went wrong</h1>
        <p className="text-gray text-sm mb-8 leading-relaxed">
          An unexpected error occurred. Please try refreshing the page.
        </p>
        <button
          onClick={reset}
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gold text-black font-medium tracking-wide transition-all duration-300 hover:bg-gold-light"
        >
          Try Again
        </button>
      </div>
    </div>
  )
}

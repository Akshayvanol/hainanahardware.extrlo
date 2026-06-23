'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function SearchOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 200)
    } else {
      setQuery('')
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex flex-col"
        >
          <div className="flex items-center justify-between p-6 border-b border-gold/10">
            <span className="font-serif text-gold text-lg tracking-[0.2em]">Search</span>
            <button onClick={onClose} className="text-white/60 hover:text-gold transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="container-main py-12 max-w-3xl mx-auto w-full">
            <div className="relative">
              <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-6 text-gold" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, categories..."
                className="w-full pl-10 pr-4 py-4 bg-transparent border-b-2 border-gold/30 text-white text-xl placeholder-gray focus:outline-none focus:border-gold transition-colors font-serif"
              />
            </div>

            {query.length > 1 && (
              <div className="mt-8">
                <p className="text-xs text-gray tracking-wider uppercase mb-4">Results for &quot;{query}&quot;</p>
                <div className="space-y-2">
                  <Link
                    href={`/products?search=${encodeURIComponent(query)}`}
                    onClick={onClose}
                    className="block p-4 bg-charcoal border border-border hover:border-gold/50 transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="block text-white group-hover:text-gold transition-colors font-medium">
                          View all results for &quot;{query}&quot;
                        </span>
                        <span className="block text-sm text-gray mt-1">Browse products matching your search</span>
                      </div>
                      <Search className="w-5 h-5 text-gray group-hover:text-gold transition-colors" />
                    </div>
                  </Link>
                </div>
              </div>
            )}

            <div className="mt-12">
              <p className="text-xs text-gray tracking-wider uppercase mb-4">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {['Drawer System', 'Hinges', 'Kitchen Organizer', 'Wardrobe Accessories', 'Aluminium Profile'].map((term) => (
                  <Link
                    key={term}
                    href={`/products?search=${encodeURIComponent(term)}`}
                    onClick={onClose}
                    className="px-4 py-2 bg-charcoal border border-border text-sm text-gray hover:text-gold hover:border-gold/50 transition-all"
                  >
                    {term}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
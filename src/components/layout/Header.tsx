'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Menu, X, ChevronDown, ArrowRight, Phone, Download, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SearchOverlay } from './SearchOverlay'

const categories = [
  { name: 'Drawer System', slug: 'drawer-system', desc: 'Premium drawer solutions' },
  { name: 'Kitchen System', slug: 'kitchen-system', desc: 'Complete kitchen organizers' },
  { name: 'Lift Up Solutions', slug: 'lift-up-solutions', desc: 'Gas lift mechanisms' },
  { name: 'Furniture Hinges', slug: 'furniture-hinges', desc: 'Soft-close hinges' },
  { name: 'Drawer Runners', slug: 'drawer-runners', desc: 'Ball bearing slides' },
  { name: 'Easy Fitting Solutions', slug: 'easy-fitting-solutions', desc: 'Quick-fit hardware' },
  { name: 'Save Space Solutions', slug: 'save-space-solutions', desc: 'Space-saving innovations' },
  { name: 'Sliding System', slug: 'sliding-system', desc: 'Wardrobe sliding doors' },
  { name: 'Aluminium Profile System', slug: 'aluminium-profile-system', desc: 'Premium aluminium profiles' },
  { name: 'Wardrobe Accessories', slug: 'wardrobe-accessories', desc: 'Luxury wardrobe fittings' },
]

export function Header() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  if (pathname.startsWith('/admin')) return null

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen || isSearchOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isMobileMenuOpen, isSearchOpen])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'bg-black/90 backdrop-blur-xl border-b border-gold/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent'
        )}
      >
        <div className="container-main">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 flex items-center justify-center border border-gold/50 transition-all duration-300 group-hover:border-gold group-hover:shadow-[0_0_20px_rgba(201,162,39,0.3)]">
                <span className="font-serif text-gold text-xl font-bold tracking-wider">H</span>
                <div className="absolute inset-0 border border-gold/20 translate-x-1 translate-y-1 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </div>
              <div>
                <span className="font-serif text-gold text-xl tracking-[0.2em] font-medium">HAINAN</span>
                <span className="block text-[10px] text-gold/60 tracking-[0.3em] uppercase">Innovation at work</span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              <Link href="/" className="text-white/70 hover:text-gold text-sm tracking-wider transition-colors">Home</Link>
              <div
                className="relative"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
                onMouseLeave={() => setIsMegaMenuOpen(false)}
              >
                <button className="flex items-center gap-1 text-white/70 hover:text-gold text-sm tracking-wider transition-colors">
                  Products <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', isMegaMenuOpen && 'rotate-180')} />
                </button>

                <AnimatePresence>
                  {isMegaMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[700px] bg-charcoal/95 backdrop-blur-xl border border-gold/20 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
                    >
                      <div className="p-6">
                        <div className="grid grid-cols-2 gap-1">
                          {categories.map((cat) => (
                            <Link
                              key={cat.slug}
                              href={`/products/${cat.slug}`}
                              className="flex items-center gap-4 p-3 rounded-lg hover:bg-gold/5 transition-all group"
                            >
                              <div className="w-10 h-10 flex-shrink-0 bg-gold/10 rounded-lg flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                                <div className="w-5 h-5 border border-gold/50 rounded-sm group-hover:border-gold transition-colors" />
                              </div>
                              <div>
                                <span className="block text-sm text-white font-medium tracking-wide group-hover:text-gold transition-colors">
                                  {cat.name}
                                </span>
                                <span className="block text-xs text-gray mt-0.5">{cat.desc}</span>
                              </div>
                              <ArrowRight className="w-4 h-4 text-gray group-hover:text-gold ml-auto opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div className="px-6 py-4 border-t border-gold/10 flex items-center justify-between">
                        <span className="text-xs text-gray">Explore all categories</span>
                        <Link href="/products" className="text-sm text-gold hover:text-gold-light transition-colors flex items-center gap-1">
                          View All <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <Link href="/about" className="text-white/70 hover:text-gold text-sm tracking-wider transition-colors">About</Link>
              <Link href="/gallery" className="text-white/70 hover:text-gold text-sm tracking-wider transition-colors">Gallery</Link>
              <Link href="/contact" className="text-white/70 hover:text-gold text-sm tracking-wider transition-colors">Contact</Link>
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="w-10 h-10 flex items-center justify-center text-white/60 hover:text-gold transition-colors"
              >
                <Search className="w-4.5 h-4.5" />
              </button>
              <Link href="/catalogue" className="btn-ghost text-sm">
                <Download className="w-4 h-4" /> Catalogue
              </Link>
              <Link href="/contact" className="btn-primary text-sm">
                <Phone className="w-4 h-4" /> Find a Dealer
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden w-10 h-10 flex items-center justify-center text-white/60 hover:text-gold transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-white/60 hover:text-gold transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl lg:hidden overflow-y-auto"
          >
            <div className="pt-24 pb-8 px-6">
              <div className="flex items-center justify-between mb-8">
                <span className="font-serif text-gold text-xl tracking-[0.2em]">Menu</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-white/60 hover:text-gold">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="space-y-1">
                <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="block py-3 text-white/70 hover:text-gold text-lg tracking-wide transition-colors border-b border-gold/10">
                  Home
                </Link>
                <Link href="/products" onClick={() => setIsMobileMenuOpen(false)} className="block py-3 text-white/70 hover:text-gold text-lg tracking-wide transition-colors border-b border-gold/10">
                  Products
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/products/${cat.slug}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 pl-4 text-white/50 hover:text-gold text-sm tracking-wide transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
                <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="block py-3 text-white/70 hover:text-gold text-lg tracking-wide transition-colors border-b border-gold/10">
                  About
                </Link>
                <Link href="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="block py-3 text-white/70 hover:text-gold text-lg tracking-wide transition-colors border-b border-gold/10">
                  Gallery
                </Link>
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block py-3 text-white/70 hover:text-gold text-lg tracking-wide transition-colors border-b border-gold/10">
                  Contact
                </Link>
                <Link href="/catalogue" onClick={() => setIsMobileMenuOpen(false)} className="block py-3 text-white/70 hover:text-gold text-lg tracking-wide transition-colors border-b border-gold/10">
                  Download Catalogue
                </Link>
              </nav>

              <div className="mt-8 space-y-3">
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary w-full text-center">
                  <MapPin className="w-4 h-4" /> Find a Dealer
                </Link>
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="btn-secondary w-full text-center">
                  <Phone className="w-4 h-4" /> Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  )
}
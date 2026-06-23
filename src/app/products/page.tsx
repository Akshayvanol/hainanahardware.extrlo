'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Search, Filter, Grid3X3, LayoutGrid, Loader2 } from 'lucide-react'
import { CategoryCard } from '@/components/ui/CategoryCard'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

export default function ProductsPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(heroScroll, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0.3])

  const [searchQuery, setSearchQuery] = useState('')
  const [gridSize, setGridSize] = useState<'large' | 'small'>('large')
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/categories')
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) setCategories(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filteredCategories = categories.filter((cat) =>
    cat.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.description?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <>
      <section ref={heroRef} className="relative h-[70vh] min-h-[500px] bg-charcoal overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <div className="relative w-full h-[130%]">
            <Image
              src="/All Photos/HAINAN PHOTO FOR WEB/2_ALUMINIUM PROFILE/6_WAVE PARTITION SLIDING SYSTEM/render (1) - Copy.jpg"
              alt="HAINAN Products"
              fill
              className="object-cover origin-top"
              priority
              sizes="100vw"
            />
          </div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_75%)]" />
        <div className="container-main relative z-10 h-full flex items-center justify-center">
          <AnimatedSection className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gold/30 bg-gold/5 mb-6">
              <div className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Our Products</span>
            </div>
            <h1 className="heading-1 mt-4 mb-6">
              <span className="text-white">Product </span>
              <span className="gold-gradient-text">Categories</span>
            </h1>
            <p className="body-lg text-gray max-w-2xl mx-auto">
              Explore our comprehensive range of furniture hardware, designed for modern living spaces.
            </p>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
            <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray" />
              <input
                type="text"
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-12"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setGridSize('large')}
                className={`w-10 h-10 flex items-center justify-center border transition-colors ${
                  gridSize === 'large' ? 'border-gold text-gold bg-gold/10' : 'border-border text-gray hover:text-gold'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setGridSize('small')}
                className={`w-10 h-10 flex items-center justify-center border transition-colors ${
                  gridSize === 'small' ? 'border-gold text-gold bg-gold/10' : 'border-border text-gray hover:text-gold'
                }`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <div className="animate-spin w-8 h-8 border-2 border-gold border-t-transparent rounded-full mx-auto mb-4" />
              <p className="text-gray text-sm">Loading categories...</p>
            </div>
          ) : (
            <>
              <div className={`grid gap-6 ${
                gridSize === 'large'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
              }`}>
                {filteredCategories.map((cat, i) => (
                  <CategoryCard
                    key={cat.slug}
                    name={cat.name}
                    slug={cat.slug}
                    description={cat.description}
                    heroImage={cat.heroImage || cat.products?.[0]?.images?.[0]?.url || null}
                    productCount={cat._count?.products}
                    index={i}
                  />
                ))}
              </div>

              {filteredCategories.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-gray text-lg">No categories found matching your search.</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  )
}
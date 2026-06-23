'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Search, ArrowRight } from 'lucide-react'
import { ProductCard } from '@/components/ui/ProductCard'
import { AnimatedSection, StaggerChildren, StaggerItem } from '@/components/ui/AnimatedSection'

interface CategoryPageProps {
  params: { categorySlug: string }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(heroScroll, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0.3])

  const [searchQuery, setSearchQuery] = useState('')
  const [category, setCategory] = useState<{ name: string; description: string } | null>(null)
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [catRes, prodRes] = await Promise.all([
          fetch('/api/categories'),
          fetch(`/api/products?category=${params.categorySlug}`),
        ])
        const catData = await catRes.json()
        const prodData = await prodRes.json()
        const found = Array.isArray(catData) ? catData.find((c: any) => c.slug === params.categorySlug) : null
        if (found) setCategory(found)
        setProducts(Array.isArray(prodData) ? prodData : [])
      } catch (e) {
        console.error('Failed to load category:', e)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [params.categorySlug])

  const filteredProducts = products.filter((p) =>
    p.name?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-gold border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-gray text-sm">Loading...</p>
        </div>
      </div>
    )
  }

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="heading-2 mb-4">Category Not Found</h1>
          <Link href="/products" className="btn-primary">Back to Products</Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <section ref={heroRef} className="relative h-[70vh] min-h-[500px] bg-charcoal overflow-hidden">
        {products[0]?.images?.[0]?.url && (
          <motion.div
            className="absolute inset-0"
            style={{ y: heroY, opacity: heroOpacity }}
          >
            <div className="relative w-full h-[130%]">
              <Image
                src={products[0].images[0].url}
                alt={category.name}
                fill
                className="object-cover origin-top"
                priority
                sizes="100vw"
              />
            </div>
          </motion.div>
        )}
        {!products[0]?.images?.[0]?.url && (
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal to-black" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_75%)]" />
        <div className="absolute inset-0 z-[5] opacity-[0.03]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="cat-wire" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <rect x="0" y="0" width="40" height="40" stroke="white" strokeWidth="0.2" fill="none" />
                <line x1="0" y1="20" x2="40" y2="20" stroke="white" strokeWidth="0.15" />
                <line x1="20" y1="0" x2="20" y2="40" stroke="white" strokeWidth="0.15" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cat-wire)" />
          </svg>
        </div>
        <div className="container-main relative z-10 h-full flex items-center justify-center">
          <AnimatedSection className="text-center">
            <nav className="flex items-center justify-center gap-2 text-xs text-gray mb-8">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
              <span className="text-gold/30">/</span>
              <Link href="/products" className="hover:text-gold transition-colors">Products</Link>
              <span className="text-gold/30">/</span>
              <span className="text-gold">{category.name}</span>
            </nav>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gold/30 bg-gold/5 mb-6">
              <div className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Category</span>
            </div>
            <h1 className="heading-1 mt-4 mb-6">
              <span className="gold-gradient-text">{category.name}</span>
            </h1>
            <p className="body-lg text-gray max-w-3xl mx-auto">{category.description}</p>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="mb-8">
            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-12"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, i) => (
              <ProductCard
                key={product.slug || product.id}
                name={product.name}
                slug={product.slug}
                categorySlug={params.categorySlug}
                shortDesc={product.shortDesc}
                image={product.images?.[0]?.url || null}
                imageAlt={product.name}
                index={i}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray text-lg">No products found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
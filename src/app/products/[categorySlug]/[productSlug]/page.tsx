'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight, Download, Phone, CheckCircle, ArrowRight, Loader2, X, ZoomIn } from 'lucide-react'
import { DynamicSpecTable } from '@/components/ui/DynamicSpecTable'
import { QuoteRequestModal } from '@/components/ui/QuoteRequestModal'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Button } from '@/components/ui/Button'

interface ProductDetailPageProps {
  params: { categorySlug: string; productSlug: string }
}



function normalizeProduct(dbProduct: any) {
  return {
    name: dbProduct.name,
    shortDesc: dbProduct.shortDesc || '',
    description: (dbProduct.descriptionPoints || []).map((p: any) => p.text),
    images: (dbProduct.images || []).map((img: any) => ({ url: img.url, alt: img.altText || img.url })),
    specColumns: (dbProduct.specColumns || []).map((col: any) => ({ id: col.id, label: col.label, order: col.order })),
    specRows: (dbProduct.specRows || []).map((row: any) => ({
      id: row.id,
      order: row.order,
      imageUrl: row.imageUrl || undefined,
      cells: (row.cells || []).map((cell: any) => ({ id: cell.id, columnId: cell.columnId, value: cell.value })),
    })),
  }
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(heroScroll, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0.3])

  const [currentImage, setCurrentImage] = useState(0)
  const [isQuoteOpen, setIsQuoteOpen] = useState(false)
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [zoomScale, setZoomScale] = useState(1)
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const lightboxImageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false

    async function fetchProduct() {
      setLoading(true)
      setError(null)

      try {
        const res = await fetch(
          `/api/products/lookup?category=${params.categorySlug}&product=${params.productSlug}`
        )

        if (cancelled) return

        if (res.ok) {
          const data = await res.json()
          setProduct(normalizeProduct(data))
        } else {
          setError('Product not found')
        }
      } catch {
        if (cancelled) return
        setError('Failed to load product')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchProduct()
    return () => { cancelled = true }
  }, [params.categorySlug, params.productSlug])

  const nextImage = useCallback(() => {
    if (!product) return
    setCurrentImage((prev) => (prev + 1) % product.images.length)
  }, [product])

  const prevImage = useCallback(() => {
    if (!product) return
    setCurrentImage((prev) => (prev - 1 + product.images.length) % product.images.length)
  }, [product])

  function openLightbox(index: number) {
    setLightboxIndex(index)
    setZoomScale(1)
    setImagePosition({ x: 0, y: 0 })
    setLightboxOpen(true)
  }

  function closeLightbox() {
    setLightboxOpen(false)
    setZoomScale(1)
    setImagePosition({ x: 0, y: 0 })
  }

  function lightboxNext(e: React.MouseEvent) {
    e.stopPropagation()
    if (!product) return
    const next = (lightboxIndex + 1) % product.images.length
    setLightboxIndex(next)
    setZoomScale(1)
    setImagePosition({ x: 0, y: 0 })
  }

  function lightboxPrev(e: React.MouseEvent) {
    e.stopPropagation()
    if (!product) return
    const prev = (lightboxIndex - 1 + product.images.length) % product.images.length
    setLightboxIndex(prev)
    setZoomScale(1)
    setImagePosition({ x: 0, y: 0 })
  }

  function handleWheel(e: React.WheelEvent) {
    e.preventDefault()
    const delta = e.deltaY > 0 ? -0.2 : 0.2
    setZoomScale((prev) => {
      const next = Math.max(1, Math.min(5, prev + delta))
      return next
    })
  }

  function handleMouseDown(e: React.MouseEvent) {
    if (zoomScale > 1) {
      setIsDragging(true)
      setDragStart({ x: e.clientX - imagePosition.x, y: e.clientY - imagePosition.y })
    }
  }

  function handleMouseMove(e: React.MouseEvent) {
    if (isDragging && zoomScale > 1) {
      setImagePosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
    }
  }

  function handleMouseUp() {
    setIsDragging(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-gold animate-spin mx-auto mb-4" />
          <p className="text-gray text-sm">Loading product...</p>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="heading-2 mb-4">Product Not Found</h1>
          <p className="text-gray mb-6">The product you&apos;re looking for doesn&apos;t exist or has been removed.</p>
          <Link href="/products" className="btn-primary">Back to Products</Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <section ref={heroRef} className="relative h-[70vh] min-h-[500px] bg-charcoal overflow-hidden">
        {product.images?.[0]?.url && (
          <motion.div
            className="absolute inset-0"
            style={{ y: heroY, opacity: heroOpacity }}
          >
            <div className="relative w-full h-[130%]">
              <Image
                src={product.images[0].url}
                alt={product.name}
                fill
                className="object-cover origin-top"
                priority
                sizes="100vw"
              />
            </div>
          </motion.div>
        )}
        {!product.images?.[0]?.url && (
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal to-black" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_75%)]" />
        <div className="container-main relative z-10 h-full flex items-center justify-center">
          <AnimatedSection className="text-center">
            <nav className="flex items-center justify-center gap-2 text-xs text-gray mb-8">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
              <span className="text-gold/30">/</span>
              <Link href="/products" className="hover:text-gold transition-colors">Products</Link>
              <span className="text-gold/30">/</span>
              <Link href={`/products/${params.categorySlug}`} className="hover:text-gold transition-colors">
                {params.categorySlug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </Link>
              <span className="text-gold/30">/</span>
              <span className="text-gold">{product.name}</span>
            </nav>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gold/30 bg-gold/5 mb-6">
              <div className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Product Detail</span>
            </div>
            <h1 className="heading-1 mt-4 mb-6">
              <span className="gold-gradient-text">{product.name}</span>
            </h1>
            <p className="body-lg text-gray max-w-2xl mx-auto">{product.shortDesc}</p>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </section>

      <section className="section-padding pt-0">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <AnimatedSection>
                <div className="relative">
                  <div
                    className="relative aspect-square bg-charcoal border border-border overflow-hidden group cursor-pointer"
                    onClick={() => openLightbox(currentImage)}
                  >
                    {product.images.length > 0 && (
                      <Image
                        src={product.images[currentImage].url}
                        alt={product.images[currentImage].alt}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <ZoomIn className="w-5 h-5 text-black" />
                      </div>
                    </div>
                    {product.images.length > 1 && (
                      <>
                        <button
                          onClick={(e) => { e.stopPropagation(); prevImage() }}
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all z-10"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); nextImage() }}
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all z-10"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                {product.images.length > 1 && (
                  <div className="flex gap-2 mt-4">
                    {product.images.map((img: any, i: number) => (
                      <button
                        key={i}
                        onClick={() => setCurrentImage(i)}
                        className={`relative w-20 h-20 border overflow-hidden ${
                          i === currentImage ? 'border-gold' : 'border-border'
                        }`}
                      >
                        <Image src={img.url} alt={img.alt} fill className="object-cover" sizes="80px" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div>
                <h1 className="heading-3 mb-4">{product.name}</h1>
                <p className="text-gold text-sm tracking-wider mb-6">{product.shortDesc}</p>

                <div className="mb-8">
                  <h3 className="font-serif text-lg text-gold mb-4 tracking-wide">Key Features</h3>
                  <ul className="space-y-3">
                    {product.description.map((point: string, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                        <span className="text-white/80 text-sm leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <Button variant="primary" onClick={() => setIsQuoteOpen(true)} className="flex-1">
                    <Phone className="w-4 h-4" /> Request Quote
                  </Button>
                  <Link href="/catalogue" className="btn-secondary flex-1 text-center">
                    <Download className="w-4 h-4" /> Download Catalogue
                  </Link>
                </div>

                <div className="p-4 bg-gold/5 border border-gold/10">
                  <p className="text-xs text-gold/80">
                    <span className="text-gold font-medium">Need help?</span> Contact us for bulk orders, custom finishes, or technical specifications.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {product.specColumns.length > 0 && product.specRows.length > 0 && (
            <AnimatedSection className="mt-16">
              <h3 className="font-serif text-2xl text-gold mb-6 tracking-wide">Specifications</h3>
              <DynamicSpecTable columns={product.specColumns} rows={product.specRows} />
            </AnimatedSection>
          )}
        </div>
      </section>

      <AnimatePresence>
        {lightboxOpen && product.images.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/60 hover:text-gold z-20 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            {product.images.length > 1 && (
              <>
                <button
                  onClick={lightboxPrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all z-20"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={lightboxNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all z-20"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <div
              ref={lightboxImageRef}
              className="relative w-full max-w-5xl aspect-square mx-16 overflow-hidden cursor-grab active:cursor-grabbing"
              onClick={(e) => e.stopPropagation()}
              onWheel={handleWheel}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              style={{ touchAction: 'none' }}
            >
              <div
                className="relative w-full h-full transition-transform duration-200"
                style={{
                  transform: `scale(${zoomScale}) translate(${imagePosition.x / zoomScale}px, ${imagePosition.y / zoomScale}px)`,
                }}
              >
                <Image
                  src={product.images[lightboxIndex].url}
                  alt={product.images[lightboxIndex].alt}
                  fill
                  className="object-contain select-none pointer-events-none"
                  sizes="100vw"
                  draggable={false}
                />
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent text-center">
              <span className="text-white text-sm">
                {lightboxIndex + 1} / {product.images.length}
              </span>
              <span className="block text-gold/80 text-xs mt-0.5">
                Scroll to zoom · Drag to pan
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <QuoteRequestModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        productName={product.name}
      />
    </>
  )
}

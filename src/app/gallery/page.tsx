'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const galleryImages = [
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/1_AVANTO-BOX 3D SLIM TANDEM.jpg', alt: 'Avanto-Box 3D Slim Tandem', category: 'Drawer System' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/3_AVERIO-BOX LED GLASS 3D TANDEM.jpg', alt: 'Averio-Box LED Glass 3D Tandem', category: 'Drawer System' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/14_PANTRY UNIT PREMIUM GLASS (4-LAYER).jpg', alt: 'Pantry Unit Premium Glass 4-Layer', category: 'Kitchen System' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/22_UNIVERSAL MAGIC CORNER PREMIUM GLASS.jpg', alt: 'Universal Magic Corner Premium', category: 'Kitchen System' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/39_CAROUSEL UNIT MILANO GREY.jpg', alt: 'Carousel Unit Milano Grey', category: 'Kitchen System' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/8_SPICE BOTTLE TRAY.jpg', alt: 'Spice Bottle Tray', category: 'Kitchen System' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/42_AVIO BI-FOLD CABINET LIFT UP.jpg', alt: 'Avio Bi-Fold Cabinet Lift Up', category: 'Lift Up Solutions' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/43_GAS LIFTER.jpg', alt: 'Gas Lifter', category: 'Lift Up Solutions' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/2_FURNITURE HARDWARE/1_SLIDE ON SOFT CLOSING HINGES.jpg', alt: 'Slide On Soft Closing Hinges', category: 'Furniture Hinges' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/2_FURNITURE HARDWARE/4_CLIP ON 3D 2 WAY SOFT CLOSING HINGES.jpg', alt: 'Clip On 3D 2 Way Hinges', category: 'Furniture Hinges' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/2_FURNITURE HARDWARE/10_QUADRO DRAWER RUNNER (40 kg.).jpg', alt: 'Quadro Drawer Runner', category: 'Drawer Runners' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/3_GENERAL HARDWARE/30BIOMETRIC CABINET LOCK.jpg', alt: 'Biometric Cabinet Lock', category: 'Easy Fitting' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/4_SAVE SPACE SOLUTION/37_BED HYDRAULIC FITTING WITH REMOTE.jpg', alt: 'Bed Hydraulic Fitting with Remote', category: 'Save Space' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/4_SAVE SPACE SOLUTION/34_FOLDING DINING TABLE BRACKET.jpg', alt: 'Folding Dining Table Bracket', category: 'Save Space' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/4_SAVE SPACE SOLUTION/41_TV SWING PIVOT.jpg', alt: 'TV Swing Pivot', category: 'Save Space' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/2_ALUMINIUM PROFILE/6_WAVE PARTITION SLIDING SYSTEM/CENTER SYNCHRONIZE OPEN -BLACK - Copy.jpg', alt: 'Wave Partition Sliding', category: 'Sliding System' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/2_ALUMINIUM PROFILE/1_ALUMINIUM HANDLE PROFILE/1_2_G HANDLE PROFILE (HOLE)/1_G Profile.jpg', alt: 'G Handle Profile', category: 'Aluminium Profile' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/2_ALUMINIUM PROFILE/1_ALUMINIUM HANDLE PROFILE/5_9_L & C Gola @ Wall  Profile Led/5_C & L GolaProfile1 - Copy.jpg', alt: 'C & L Gola Profile LED', category: 'Aluminium Profile' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/2_ALUMINIUM PROFILE/2_ALUMINIUM SHUTTER PROFILE/1_2_STANDARD SHUTTER PROFILE 45MM/2_STANDARD SHUTTER PROFILE 45MM.jpg', alt: 'Standard Shutter Profile', category: 'Aluminium Profile' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/2_ALUMINIUM PROFILE/8_WAVE SWING OPENABLE DOOR SYSTEM/1_GOLD BRUSH FINISJ_GLASS DOOR SAME AS SAMPLE_HANDLE MORTISE LOCK.jpg', alt: 'Wave Swing Openable Door', category: 'Sliding System' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/3_WARDROBE ACCESSORIES/1_LEATHER  JEWELLERY TRAY.jpg', alt: 'Leather Jewellery Tray', category: 'Wardrobe Accessories' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/3_WARDROBE ACCESSORIES/2_TROUSER RACK.JPG', alt: 'Trouser Rack', category: 'Wardrobe Accessories' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/3_WARDROBE ACCESSORIES/11_WATCH WINDER.jpg', alt: 'Watch Winder', category: 'Wardrobe Accessories' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/3_WARDROBE ACCESSORIES/12_MULTI LAYER ROTATING SHOE.jpg', alt: 'Multi Layer Rotating Shoe', category: 'Wardrobe Accessories' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/3_WARDROBE ACCESSORIES/13_REVOLVE MIRROR.jpg', alt: 'Revolve Mirror', category: 'Wardrobe Accessories' },
  { src: '/All Photos/HAINAN PHOTO FOR WEB/3_WARDROBE ACCESSORIES/10_SAFE BOX.jpg', alt: 'Safe Box', category: 'Wardrobe Accessories' },
]

const categories = ['All', ...Array.from(new Set(galleryImages.map((img) => img.category)))]

export default function GalleryPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(heroScroll, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0.3])

  const [selectedCategory, setSelectedCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = selectedCategory === 'All' ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

  const openLightbox = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! + 1) % filtered.length)
    }
  }

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! - 1 + filtered.length) % filtered.length)
    }
  }

  return (
    <>
      <section ref={heroRef} className="relative h-[70vh] min-h-[500px] bg-charcoal overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <div className="relative w-full h-[130%]">
            <Image
              src="/All Photos/HAINAN PHOTO FOR WEB/2_ALUMINIUM PROFILE/3_AESTRIO WARDROBE GLASS SLIDING SYSTEM/1_GLASSFRAME (4) NEW_FINISH CHANGE SHAPAIN COLOR CHANGE - Copy.jpg"
              alt="HAINAN Gallery"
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
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Gallery</span>
            </div>
            <h1 className="heading-1 mt-4 mb-6">
              <span className="text-white">Our </span>
              <span className="gold-gradient-text">Collection</span>
            </h1>
            <p className="body-lg text-gray max-w-2xl mx-auto">
              Explore our premium range of furniture hardware products.
            </p>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </section>

      <section className="section-padding">
        <div className="container-main">
          <AnimatedSection className="mb-12">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-sm tracking-wide transition-all ${
                    selectedCategory === cat
                      ? 'bg-gold text-black'
                      : 'border border-border text-gray hover:text-gold hover:border-gold/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((img, i) => (
              <motion.div
                key={`${img.src}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="break-inside-avoid"
              >
                <div
                  className="relative group cursor-pointer overflow-hidden bg-charcoal border border-border hover:border-gold/50 transition-all"
                  onClick={() => openLightbox(i)}
                >
                  <div className="relative aspect-square">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                        <ZoomIn className="w-5 h-5 text-black" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white text-sm font-medium">{img.alt}</span>
                      <span className="block text-gold/80 text-xs mt-0.5">{img.category}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button onClick={(e) => { e.stopPropagation(); closeLightbox() }} className="absolute top-6 right-6 text-white/60 hover:text-gold z-10">
              <X className="w-8 h-8" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prevImage() }} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all z-10">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); nextImage() }} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all z-10">
              <ChevronRight className="w-6 h-6" />
            </button>
            <div className="relative w-full max-w-4xl aspect-square mx-8" onClick={(e) => e.stopPropagation()}>
              <Image
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent text-center">
                <span className="text-white font-medium">{filtered[lightboxIndex].alt}</span>
                <span className="block text-gold/80 text-sm mt-1">{filtered[lightboxIndex].category}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
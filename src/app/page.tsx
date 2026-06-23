'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone, Download, ChevronRight, Star, Shield, Award, BadgeCheck, CheckCircle, Package, Truck, Zap, Users, ChevronLeft } from 'lucide-react'
import { CategoryCard } from '@/components/ui/CategoryCard'
import { AnimatedSection, StaggerChildren, StaggerItem } from '@/components/ui/AnimatedSection'
import { WireframeDivider } from '@/components/ui/WireframeDivider'
import { TimelineSection } from '@/components/ui/TimelineSection'
import { Button } from '@/components/ui/Button'

const heroSlides = [
  {
    word: 'PRECISION',
    subtitle: 'Engineered with meticulous attention to every detail',
    image: '/All Photos/HAINAN PHOTO FOR WEB/2_ALUMINIUM PROFILE/8_WAVE SWING OPENABLE DOOR SYSTEM/1_GOLD BRUSH FINISJ_GLASS DOOR SAME AS SAMPLE_HANDLE MORTISE LOCK.jpg',
    alt: 'Premium Aluminium Door System',
  },
  {
    word: 'PERFECTION',
    subtitle: 'Delivering flawless quality in every product we craft',
    image: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/1_AVANTO-BOX 3D SLIM TANDEM.jpg',
    alt: 'Modern Kitchen Drawer System',
  },
  {
    word: 'PASSION',
    subtitle: 'Driven by a passion for transforming living spaces',
    image: '/All Photos/HAINAN PHOTO FOR WEB/2_ALUMINIUM PROFILE/6_WAVE PARTITION SLIDING SYSTEM/render (1) - Copy.jpg',
    alt: 'Elegant Sliding Partition System',
  },
]

const categories = [
  { name: 'Drawer System', slug: 'drawer-system', desc: 'Premium drawer solutions', image: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/1_AVANTO-BOX 3D SLIM TANDEM.jpg' },
  { name: 'Kitchen System', slug: 'kitchen-system', desc: 'Complete kitchen organizers', image: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/14_PANTRY UNIT PREMIUM GLASS (4-LAYER).jpg' },
  { name: 'Lift Up Solutions', slug: 'lift-up-solutions', desc: 'Gas lift mechanisms', image: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/43_GAS LIFTER.jpg' },
  { name: 'Furniture Hinges', slug: 'furniture-hinges', desc: 'Soft-close hinges', image: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/2_FURNITURE HARDWARE/1_SLIDE ON SOFT CLOSING HINGES.jpg' },
  { name: 'Drawer Runners', slug: 'drawer-runners', desc: 'Ball bearing slides', image: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/2_FURNITURE HARDWARE/10_QUADRO DRAWER RUNNER (40 kg.).jpg' },
  { name: 'Easy Fitting Solutions', slug: 'easy-fitting-solutions', desc: 'Quick-fit hardware', image: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/3_GENERAL HARDWARE/30BIOMETRIC CABINET LOCK.jpg' },
  { name: 'Save Space Solutions', slug: 'save-space-solutions', desc: 'Space-saving innovations', image: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/4_SAVE SPACE SOLUTION/37_BED HYDRAULIC FITTING WITH REMOTE.jpg' },
  { name: 'Sliding System', slug: 'sliding-system', desc: 'Wardrobe sliding doors', image: '/All Photos/HAINAN PHOTO FOR WEB/2_ALUMINIUM PROFILE/6_WAVE PARTITION SLIDING SYSTEM/render (1) - Copy.jpg' },
  { name: 'Aluminium Profile System', slug: 'aluminium-profile-system', desc: 'Premium aluminium profiles', image: '/All Photos/HAINAN PHOTO FOR WEB/2_ALUMINIUM PROFILE/1_ALUMINIUM HANDLE PROFILE/1_2_G HANDLE PROFILE (HOLE)/1_G Profile.jpg' },
  { name: 'Wardrobe Accessories', slug: 'wardrobe-accessories', desc: 'Luxury wardrobe fittings', image: '/All Photos/HAINAN PHOTO FOR WEB/3_WARDROBE ACCESSORIES/1_LEATHER  JEWELLERY TRAY.jpg' },
]

const usps = [
  { icon: Package, title: '50,000+ Cycle Tested', desc: 'Every product undergoes rigorous durability testing exceeding industry standards' },
  { icon: Shield, title: '5 Year Warranty', desc: 'Complete peace of mind with our comprehensive warranty coverage' },
  { icon: Award, title: 'ISO 9001:2015 Certified', desc: 'Manufactured under strict quality management systems' },
  { icon: Truck, title: 'Pan-India Delivery', desc: 'Fast and reliable delivery to your doorstep across India' },
]

const stats = [
  { value: '250+', label: 'Products' },
  { value: '10', label: 'Categories' },
  { value: '5000+', label: 'Happy Clients' },
  { value: '50K+', label: 'Cycles Tested' },
]

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [journeyBg, setJourneyBg] = useState('')
  const heroRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20, mass: 1 })
  const bgY = useTransform(smoothProgress, [0, 1], ['0%', '30%'])

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }, [])

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000)
    return () => clearInterval(interval)
  }, [nextSlide])

  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then(data => {
        if (data?.journeyBgImage) setJourneyBg(data.journeyBgImage)
      })
      .catch(() => {})
  }, [])

  return (
    <>
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col overflow-hidden"
      >
        {/* Background Image Slider with Parallax */}
        <motion.div className="absolute inset-0" style={{ y: bgY, willChange: 'transform' }}>
          <div className="absolute inset-0 h-[130%] -top-[15%]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
                className="absolute inset-0"
              >
                <Image
                  src={heroSlides[currentSlide].image}
                  alt={heroSlides[currentSlide].alt}
                  fill
                  className="object-cover"
                  priority={currentSlide === 0}
                  sizes="100vw"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-black z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 z-10" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] animate-float z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gold/3 rounded-full blur-[100px] animate-float z-10" style={{ animationDelay: '3s' }} />

        {/* Blueprint Grid */}
        <div className="absolute inset-0 z-[5] opacity-[0.03]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="blueprint" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M0 30 L60 30 M30 0 L30 60" stroke="white" strokeWidth="0.3" />
                <circle cx="30" cy="30" r="2" stroke="white" strokeWidth="0.3" fill="none" />
                <rect x="10" y="10" width="40" height="40" stroke="white" strokeWidth="0.2" fill="none" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#blueprint)" />
          </svg>
        </div>

        {/* Hero Content */}
        <div className="flex-1 flex items-center justify-center">
          <div className="container-main relative z-20 pt-20 sm:pt-32 pb-8 sm:pb-12">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 border border-gold/20 text-gold/80 text-xs tracking-[0.3em] uppercase">
                <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
                Welcome to HAINAN Hardware
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-8"
            >
              <h1 className="heading-1 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.1]">
                <span className="block text-white/90">The Art of</span>
                <span className="block mt-2 relative h-[1.2em] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentSlide}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -50 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 gold-gradient-text font-serif"
                    >
                      {heroSlides[currentSlide].word}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.p
                key={currentSlide}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="body-lg text-gray max-w-2xl mx-auto mb-12"
              >
                {heroSlides[currentSlide].subtitle}
              </motion.p>
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/products" className="btn-primary text-base px-10 py-4">
                Explore Products <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/catalogue" className="btn-secondary text-base px-10 py-4">
                <Download className="w-4 h-4" /> Download Catalogue
              </Link>
            </motion.div>
          </div>
        </div>
        </div>

        {/* Slider Navigation */}
        <div className="relative z-20 pb-4 sm:pb-6 flex justify-center">
          <div className="flex flex-col items-center gap-3 sm:gap-4">
            {/* Prev/Next + Dots */}
            <div className="flex items-center justify-center gap-2 sm:gap-4">
              <button
                onClick={prevSlide}
                className="w-8 h-8 sm:w-10 sm:h-10 border border-gold/30 flex items-center justify-center text-gold/60 hover:text-gold hover:border-gold/60 transition-all flex-shrink-0"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>

              <div className="flex items-center gap-1.5 sm:gap-2">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-1 transition-all duration-500 ${
                      index === currentSlide
                        ? 'w-6 sm:w-8 bg-gold'
                        : 'w-1.5 sm:w-2 bg-gold/30 hover:bg-gold/50'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="w-8 h-8 sm:w-10 sm:h-10 border border-gold/30 flex items-center justify-center text-gold/60 hover:text-gold hover:border-gold/60 transition-all flex-shrink-0"
                aria-label="Next slide"
              >
                <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </div>

            <span className="text-[10px] text-gold/50 tracking-[0.3em] uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-px h-6 sm:h-8 bg-gradient-to-b from-gold/50 to-transparent"
            />
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="relative py-8 bg-charcoal border-y border-gold/10">
        <div className="container-main">
          <StaggerChildren className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <StaggerItem key={stat.label} className="text-center">
                <span className="block font-serif text-3xl sm:text-4xl text-gold font-bold">{stat.value}</span>
                <span className="block text-xs text-gray tracking-[0.2em] uppercase mt-1">{stat.label}</span>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="section-padding">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div className="relative grid grid-cols-12 grid-rows-[1fr_1fr] gap-3 h-[480px]">
                <div className="col-span-7 row-span-2 relative overflow-hidden group cursor-pointer">
                  <Image
                    src="/All Photos/HAINAN PHOTO FOR WEB/3_WARDROBE ACCESSORIES/1_LEATHER  JEWELLERY TRAY.jpg"
                    alt="Craftsmanship"
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-105"
                    sizes="350px"
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors duration-500" />
                  <div className="absolute top-0 left-0 right-0 h-full flex flex-col justify-between p-6">
                    <div className="w-10 h-10 border border-gold/30 flex items-center justify-center">
                      <div className="w-2 h-2 bg-gold/60" />
                    </div>
                    <div>
                      <span className="text-[10px] text-gold/50 tracking-[0.3em] uppercase block mb-2">Since 2021</span>
                      <span className="text-white font-serif text-2xl tracking-wide leading-tight block">Crafted<br/>with Pride</span>
                      <div className="w-12 h-px bg-gold/40 mt-3" />
                    </div>
                  </div>
                </div>

                <div className="col-span-5 relative overflow-hidden group cursor-pointer">
                  <Image
                    src="/All Photos/HAINAN PHOTO FOR WEB/2_ALUMINIUM PROFILE/8_WAVE SWING OPENABLE DOOR SYSTEM/1_GOLD BRUSH FINISJ_GLASS DOOR SAME AS SAMPLE_HANDLE MORTISE LOCK.jpg"
                    alt="Innovation"
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-105"
                    sizes="200px"
                  />
                  <div className="absolute inset-0 bg-black/55 group-hover:bg-black/40 transition-colors duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-[10px] text-gold/50 tracking-[0.3em] uppercase block mb-1">Innovation</span>
                    <span className="text-white font-serif text-base tracking-wide">Design Forward</span>
                  </div>
                </div>

                <div className="col-span-5 relative overflow-hidden group cursor-pointer">
                  <Image
                    src="/All Photos/HAINAN PHOTO FOR WEB/3_WARDROBE ACCESSORIES/11_WATCH WINDER.jpg"
                    alt="Quality"
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-105"
                    sizes="200px"
                  />
                  <div className="absolute inset-0 bg-black/55 group-hover:bg-black/40 transition-colors duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-[10px] text-gold/50 tracking-[0.3em] uppercase block mb-1">Quality</span>
                    <span className="text-white font-serif text-base tracking-wide">Built to Last</span>
                  </div>
                </div>

                <div className="absolute -top-2 -left-2 w-20 h-20 border border-gold/15 pointer-events-none" />
                <div className="absolute -bottom-2 -right-2 w-20 h-20 border border-gold/15 pointer-events-none" />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div>
                <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">About Us</span>
                <h2 className="heading-2 mt-4 mb-6">
                  <span className="text-white">Welcome to </span>
                  <span className="gold-gradient-text">HAINAN</span>
                </h2>
                <p className="body-md text-gray mb-6 leading-relaxed">
                  Since its inception, HAINAN has been a prominent and trusted source of furniture hardware solutions. With a strong commitment to quality and innovation, we have consistently met and exceeded the expectations of our valued clients.
                </p>
                <p className="body-md text-gray mb-8 leading-relaxed">
                  Our extensive range of products — from drawer systems to wardrobe accessories — is designed to transform everyday living spaces into extraordinary experiences.
                </p>
                <div className="space-y-3 mb-8">
                  {['Premium Quality Materials', 'Innovative Design Solutions', 'Trusted by 5000+ Clients'].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-gold" />
                      <span className="text-white/80 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
                <Link href="/about" className="btn-primary">
                  Our Story <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <WireframeDivider>Our Journey</WireframeDivider>

      {/* Journey Timeline */}
      <section className="relative overflow-hidden">
        {journeyBg && (
          <div className="absolute inset-0">
            <Image
              src={journeyBg}
              alt=""
              fill
              className="object-cover opacity-60"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
          </div>
        )}
        <div className="section-padding relative z-10">
          <div className="container-main">
            <AnimatedSection className="text-center mb-16">
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Since 2021</span>
              <h2 className="heading-2 mt-4">
                <span className="text-white">Our </span>
                <span className="gold-gradient-text">Journey</span>
              </h2>
            </AnimatedSection>
            <TimelineSection />
          </div>
        </div>
      </section>

      <WireframeDivider>Categories</WireframeDivider>

      {/* Featured Categories */}
      <section className="section-padding pt-0">
        <div className="container-main">
          <AnimatedSection className="text-center mb-16">
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Our Range</span>
            <h2 className="heading-2 mt-4">
              <span className="text-white">Explore </span>
              <span className="gold-gradient-text">Categories</span>
            </h2>
            <p className="body-md text-gray mt-4 max-w-xl mx-auto">
              Discover our comprehensive range of furniture hardware, designed for modern living spaces.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <CategoryCard
                key={cat.slug}
                name={cat.name}
                slug={cat.slug}
                description={cat.desc}
                heroImage={cat.image}
                index={i}
              />
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link href="/products" className="btn-secondary">
              View All Categories <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <WireframeDivider>Why HAINAN</WireframeDivider>

      {/* Why HAINAN USPs */}
      <section className="section-padding pt-0">
        <div className="container-main">
          <AnimatedSection className="text-center mb-16">
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Why Choose Us</span>
            <h2 className="heading-2 mt-4">
              <span className="text-white">The HAINAN </span>
              <span className="gold-gradient-text">Advantage</span>
            </h2>
          </AnimatedSection>

          <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {usps.map((usp) => (
              <StaggerItem key={usp.title}>
                <div className="card p-8 text-center h-full hover:border-gold/50 transition-all group">
                  <div className="w-16 h-16 mx-auto bg-gold/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                    <usp.icon className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-serif text-lg text-white mb-3 tracking-wide">{usp.title}</h3>
                  <p className="text-gray text-sm leading-relaxed">{usp.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-gold/5 to-gold/10" />
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="container-main relative z-10">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h2 className="heading-2 mb-6">
              <span className="text-white">Ready to Transform </span>
              <span className="gold-gradient-text">Your Space?</span>
            </h2>
            <p className="body-lg text-gray mb-10">
              Connect with our team for bulk orders, custom solutions, or to find a dealer near you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary text-base px-10 py-4">
                <Phone className="w-4 h-4" /> Contact Us
              </Link>
              <Link href="/catalogue" className="btn-secondary text-base px-10 py-4">
                <Download className="w-4 h-4" /> Download Catalogue
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
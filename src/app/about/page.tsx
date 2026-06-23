'use client'

import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { CheckCircle, ArrowRight, Shield, Award, Users, Package } from 'lucide-react'
import { AnimatedSection, StaggerChildren, StaggerItem } from '@/components/ui/AnimatedSection'
import { WireframeDivider } from '@/components/ui/WireframeDivider'
import { TimelineSection } from '@/components/ui/TimelineSection'

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(heroScroll, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0.3])

  const gridRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: gridScroll } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  })
  const gridY = useTransform(gridScroll, [0, 1], ['10%', '-10%'])

  const images = [
    {
      name: 'Kitchen',
      image: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/14_PANTRY UNIT PREMIUM GLASS (4-LAYER).jpg',
      span: 'row-span-2',
    },
    {
      name: 'Bedroom',
      image: '/All Photos/HAINAN PHOTO FOR WEB/3_WARDROBE ACCESSORIES/1_LEATHER  JEWELLERY TRAY.jpg',
      span: '',
    },
    {
      name: 'Living',
      image: '/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/4_SAVE SPACE SOLUTION/41_TV SWING PIVOT.jpg',
      span: '',
    },
    {
      name: 'Wardrobe',
      image: '/All Photos/HAINAN PHOTO FOR WEB/3_WARDROBE ACCESSORIES/11_WATCH WINDER.jpg',
      span: '',
    },
  ]

  return (
    <>
      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative h-[70vh] min-h-[500px] bg-charcoal overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <div className="relative w-full h-[130%]">
            <Image
              src="/All Photos/HAINAN PHOTO FOR WEB/3_WARDROBE ACCESSORIES/1_LEATHER  JEWELLERY TRAY.jpg"
              alt="HAINAN About"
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
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">About Us</span>
            </div>
            <h1 className="heading-1 mt-4 mb-6">
              <span className="text-white">The </span>
              <span className="gold-gradient-text">HAINAN</span>
              <span className="text-white"> Story</span>
            </h1>
            <p className="body-lg text-gray max-w-2xl mx-auto">
              Since its inception, HAINAN has been a prominent and trusted source of furniture hardware solutions.
            </p>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </section>

      {/* Our Story + Image Grid Section */}
      <section className="section-padding">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Our Story</span>
              <h2 className="heading-2 mt-4 mb-6">
                <span className="text-white">Innovation at </span>
                <span className="gold-gradient-text">Work</span>
              </h2>
              <p className="body-md text-gray mb-6 leading-relaxed">
                With a strong commitment to quality and innovation, we have consistently met and exceeded the expectations of our valued clients. Our journey began in 2021 with a vision to transform the furniture hardware industry in India.
              </p>
              <p className="body-md text-gray mb-6 leading-relaxed">
                Today, HAINAN stands as a complete hardware solutions brand — from kitchen to bedroom — offering over 250 products across 10 categories. Our products are designed to combine aesthetics with functionality, bringing luxury and convenience to everyday living spaces.
              </p>
              <p className="body-md text-gray mb-8 leading-relaxed">
                Every HAINAN product undergoes rigorous testing, with our drawer systems and hinges certified for over 50,000 cycle testing — ensuring lasting performance and reliability.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Package, label: '250+ Products' },
                  { icon: Shield, label: 'ISO Certified' },
                  { icon: Award, label: '5 Year Warranty' },
                  { icon: Users, label: '5000+ Clients' },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ scale: 1.02, borderColor: 'rgba(201,162,39,0.3)' }}
                    className="flex items-center gap-3 p-4 bg-charcoal border border-gold/10 transition-all"
                  >
                    <item.icon className="w-5 h-5 text-gold" />
                    <span className="text-white/80 text-sm">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div ref={gridRef} className="relative">
                <div className="absolute -top-5 -right-5 w-32 h-32 border border-gold/15 pointer-events-none" />
                <div className="absolute -bottom-5 -left-5 w-32 h-32 border border-gold/15 pointer-events-none" />
                <motion.div style={{ y: gridY }} className="relative">
                  <div className="grid grid-cols-2 grid-rows-2 gap-3">
                    {images.map((space, i) => (
                      <motion.div
                        key={space.name}
                        whileHover={{ scale: 1.03, zIndex: 10 }}
                        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className={`relative overflow-hidden group cursor-pointer ${space.span} border border-gold/10 hover:border-gold/40 transition-colors duration-500`}
                      >
                        <Image
                          src={space.image}
                          alt={space.name}
                          fill
                          className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                          sizes="(max-width: 768px) 50vw, 25vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-br from-gold/0 to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                          <span className="text-gold/70 text-[10px] tracking-[0.25em] uppercase block mb-1 group-hover:text-gold transition-colors duration-300">Explore</span>
                          <span className="text-white text-lg font-serif tracking-wide">{space.name}</span>
                        </div>
                        <div className="absolute top-3 right-3 w-8 h-8 border border-gold/20 group-hover:border-gold/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 rotate-45 group-hover:rotate-0">
                          <ArrowRight className="w-3.5 h-3.5 text-gold -rotate-45 group-hover:rotate-0" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <WireframeDivider>Our Journey</WireframeDivider>

      <section className="section-padding pt-0">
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
      </section>

      <WireframeDivider>Values</WireframeDivider>

      <section className="section-padding pt-0">
        <div className="container-main">
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Quality First', desc: 'Every product undergoes rigorous testing to meet our high standards of durability and performance.' },
              { title: 'Innovation Driven', desc: 'Continuously evolving our designs and technology to bring the latest solutions to our customers.' },
              { title: 'Customer Trust', desc: 'Building lasting relationships through reliable products, transparent practices, and exceptional service.' },
            ].map((value, i) => (
              <StaggerItem key={value.title}>
                <motion.div
                  whileHover={{ y: -6, borderColor: 'rgba(201,162,39,0.4)' }}
                  transition={{ duration: 0.3 }}
                  className="relative p-8 h-full text-center bg-charcoal border border-gold/10 overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative">
                    <div className="w-16 h-16 mx-auto bg-gold/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gold/15 group-hover:scale-110 transition-all duration-500">
                      <CheckCircle className="w-7 h-7 text-gold" />
                    </div>
                    <h3 className="font-serif text-xl text-white mb-3 tracking-wide">{value.title}</h3>
                    <p className="text-gray text-sm leading-relaxed">{value.desc}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-gold/5 to-gold/10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="container-main relative z-10">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h2 className="heading-2 mb-6">
              <span className="text-white">Ready to </span>
              <span className="gold-gradient-text">Partner with Us?</span>
            </h2>
            <p className="body-lg text-gray mb-10">
              Join thousands of dealers, architects, and designers who trust HAINAN for their projects.
            </p>
            <Link href="/contact" className="btn-primary text-base px-10 py-4">
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
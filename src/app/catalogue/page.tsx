'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Download, CheckCircle, FileText, ArrowRight } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export default function CataloguePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(heroScroll, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0.3])

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          message: 'Catalogue download request',
          type: 'catalogue-download',
        }),
      })
      if (res.ok) {
        setIsSuccess(true)
        window.open('/catalogue/hainan-catalogue.pdf', '_blank')
      }
    } catch (error) {
      console.error('Catalogue request failed:', error)
    } finally {
      setIsSubmitting(false)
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
              src="/All Photos/HAINAN PHOTO FOR WEB/2_ALUMINIUM PROFILE/8_WAVE SWING OPENABLE DOOR SYSTEM/1_GOLD BRUSH FINISJ_GLASS DOOR SAME AS SAMPLE_HANDLE MORTISE LOCK - Copy - Copy.jpg"
              alt="HAINAN Catalogue"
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
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Catalogue</span>
            </div>
            <h1 className="heading-1 mt-4 mb-6">
              <span className="text-white">Download </span>
              <span className="gold-gradient-text">Catalogue</span>
            </h1>
            <p className="body-lg text-gray max-w-2xl mx-auto">
              Get our complete product catalogue with detailed specifications and pricing.
            </p>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="max-w-2xl mx-auto">
            <AnimatedSection>
              {isSuccess ? (
                <div className="card p-12 text-center">
                  <CheckCircle className="w-16 h-16 text-gold mx-auto mb-6" />
                  <h2 className="heading-3 mb-4">Thank You!</h2>
                  <p className="text-gray mb-8">
                    Your download should start automatically. If it doesn&apos;t, click the button below.
                  </p>
                  <a
                    href="/catalogue/hainan-catalogue.pdf"
                    download
                    className="btn-primary inline-flex"
                  >
                    <Download className="w-4 h-4" /> Download Again
                  </a>
                </div>
              ) : (
                <div className="card overflow-hidden">
                  <div className="relative h-48 bg-gradient-to-br from-charcoal to-black flex items-center justify-center">
                    <div className="text-center">
                      <FileText className="w-16 h-16 text-gold/30 mx-auto mb-3" />
                      <span className="text-gold/60 text-sm tracking-wider">HAINAN Product Catalogue 2026</span>
                    </div>
                  </div>
                  <div className="p-8">
                    <h2 className="heading-3 mb-4">
                      <span className="text-white">Get Our </span>
                      <span className="gold-gradient-text">Complete Catalogue</span>
                    </h2>
                    <p className="text-gray text-sm mb-8 leading-relaxed">
                      Fill in your details below to download our comprehensive product catalogue featuring all 250+ products across 10 categories with detailed specifications.
                    </p>

                    <form onSubmit={handleDownload} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                          label="Full Name"
                          placeholder="Your name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                        <Input
                          label="Phone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </div>
                      <Input
                        label="Email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      <Button type="submit" variant="primary" className="w-full" loading={isSubmitting}>
                        <Download className="w-4 h-4" /> Download Catalogue
                      </Button>
                    </form>

                    <p className="text-xs text-gray/60 mt-4 text-center">
                      By downloading, you agree to receive product updates from HAINAN Hardware.
                    </p>
                  </div>
                </div>
              )}
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  )
}
'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Phone, Mail, MapPin, Send, CheckCircle, Clock, Globe } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'

export default function ContactPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(heroScroll, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0.3])

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, message: `[Company: ${form.company}] ${form.message}` }),
      })
      if (res.ok) {
        setIsSuccess(true)
        setForm({ name: '', email: '', phone: '', company: '', message: '' })
      }
    } catch (error) {
      console.error('Contact form failed:', error)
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
              src="/All Photos/HAINAN PHOTO FOR WEB/1_KITCHEN PRODUCTS/1_KITCHEN PRODUCTS/22_UNIVERSAL MAGIC CORNER PREMIUM GLASS.jpg"
              alt="HAINAN Contact"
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
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Contact Us</span>
            </div>
            <h1 className="heading-1 mt-4 mb-6">
              <span className="text-white">Get in </span>
              <span className="gold-gradient-text">Touch</span>
            </h1>
            <p className="body-lg text-gray max-w-2xl mx-auto">
              Have a question or need a quote? We&apos;d love to hear from you.
            </p>
          </AnimatedSection>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-2">
              <AnimatedSection>
                <h3 className="heading-3 mb-6">
                  <span className="text-white">Contact </span>
                  <span className="gold-gradient-text">Information</span>
                </h3>

                <div className="space-y-6 mb-10">
                  <a href="tel:+919876543210" className="flex items-start gap-4 group">
                    <div className="w-12 h-12 bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                      <Phone className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <span className="block text-white font-medium mb-1">Phone</span>
                      <span className="text-gray text-sm group-hover:text-gold transition-colors">+91 98765 43210</span>
                    </div>
                  </a>

                  <a href="mailto:info@hainanhardware.com" className="flex items-start gap-4 group">
                    <div className="w-12 h-12 bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                      <Mail className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <span className="block text-white font-medium mb-1">Email</span>
                      <span className="text-gray text-sm group-hover:text-gold transition-colors">info@hainanhardware.com</span>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <span className="block text-white font-medium mb-1">Address</span>
                      <span className="text-gray text-sm">HAINAN Hardware, Industrial Area, India</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <span className="block text-white font-medium mb-1">Business Hours</span>
                      <span className="text-gray text-sm">Mon - Sat: 9:00 AM - 6:00 PM</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-charcoal border border-gold/10">
                  <h4 className="font-serif text-lg text-gold mb-3 tracking-wide">Find a Dealer</h4>
                  <p className="text-gray text-sm mb-4">
                    Looking for HAINAN products near you? Connect with our authorized dealers across India.
                  </p>
                  <Button variant="secondary" className="w-full">
                    <MapPin className="w-4 h-4" /> Find Nearest Dealer
                  </Button>
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-3">
              <AnimatedSection delay={0.2}>
                <div className="card p-8">
                  <h3 className="heading-3 mb-6">
                    <span className="text-white">Send Us a </span>
                    <span className="gold-gradient-text">Message</span>
                  </h3>

                  {isSuccess ? (
                    <div className="text-center py-12">
                      <CheckCircle className="w-16 h-16 text-gold mx-auto mb-4" />
                      <h4 className="font-serif text-xl text-white mb-2">Thank You!</h4>
                      <p className="text-gray text-sm">Your message has been sent. We will get back to you shortly.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Input
                          label="Full Name"
                          placeholder="Your name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          required
                        />
                        <Input
                          label="Email"
                          type="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Input
                          label="Phone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          required
                        />
                        <Input
                          label="Company"
                          placeholder="Your company name"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                        />
                      </div>
                      <Textarea
                        label="Message"
                        placeholder="Tell us about your requirements..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        rows={5}
                        required
                      />
                      <Button type="submit" variant="primary" className="w-full sm:w-auto" loading={isSubmitting}>
                        <Send className="w-4 h-4" /> Send Message
                      </Button>
                    </form>
                  )}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      <section className="h-[400px] bg-charcoal border-t border-gold/10 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-12 h-12 text-gold/30 mx-auto mb-4" />
          <p className="text-gray">Map integration — Add your Google Maps embed code here</p>
        </div>
      </section>
    </>
  )
}
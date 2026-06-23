'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube, ArrowUpRight, Shield, Award, BadgeCheck } from 'lucide-react'

const categories = [
  { name: 'Drawer System', slug: 'drawer-system' },
  { name: 'Kitchen System', slug: 'kitchen-system' },
  { name: 'Lift Up Solutions', slug: 'lift-up-solutions' },
  { name: 'Furniture Hinges', slug: 'furniture-hinges' },
  { name: 'Drawer Runners', slug: 'drawer-runners' },
  { name: 'Easy Fitting Solutions', slug: 'easy-fitting-solutions' },
  { name: 'Save Space Solutions', slug: 'save-space-solutions' },
  { name: 'Sliding System', slug: 'sliding-system' },
  { name: 'Aluminium Profile System', slug: 'aluminium-profile-system' },
  { name: 'Wardrobe Accessories', slug: 'wardrobe-accessories' },
]

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'About Us', href: '/about' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Catalogue', href: '/catalogue' },
  { name: 'Contact', href: '/contact' },
  { name: 'Find a Dealer', href: '/contact' },
]

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-gold/10">
      <div className="absolute inset-0 bg-hero-pattern opacity-30 pointer-events-none" />

      <div className="container-main relative">
        <div className="section-padding pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center gap-3 group mb-6">
                <div className="relative w-10 h-10 flex items-center justify-center border border-gold/50">
                  <span className="font-serif text-gold text-xl font-bold">H</span>
                  <div className="absolute inset-0 border border-gold/20 translate-x-1 translate-y-1" />
                </div>
                <div>
                  <span className="font-serif text-gold text-xl tracking-[0.2em] font-medium">HAINAN</span>
                  <span className="block text-[10px] text-gold/60 tracking-[0.3em] uppercase">Innovation at work</span>
                </div>
              </Link>
              <p className="text-gray text-sm leading-relaxed mb-6">
                Since its inception, HAINAN has been a prominent and trusted source of furniture hardware solutions with a strong commitment to quality and innovation.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 flex items-center justify-center border border-gold/20 text-gold/60 hover:text-gold hover:border-gold transition-all hover:shadow-[0_0_15px_rgba(201,162,39,0.2)]" aria-label="Facebook">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center border border-gold/20 text-gold/60 hover:text-gold hover:border-gold transition-all hover:shadow-[0_0_15px_rgba(201,162,39,0.2)]" aria-label="Instagram">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center border border-gold/20 text-gold/60 hover:text-gold hover:border-gold transition-all hover:shadow-[0_0_15px_rgba(201,162,39,0.2)]" aria-label="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center border border-gold/20 text-gold/60 hover:text-gold hover:border-gold transition-all hover:shadow-[0_0_15px_rgba(201,162,39,0.2)]" aria-label="YouTube">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-serif text-gold text-lg tracking-wider mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray text-sm hover:text-gold transition-colors flex items-center gap-2 group">
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-gold text-lg tracking-wider mb-6">Categories</h4>
              <ul className="space-y-3">
                {categories.map((cat) => (
                  <li key={cat.slug}>
                    <Link href={`/products/${cat.slug}`} className="text-gray text-sm hover:text-gold transition-colors flex items-center gap-2 group">
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-gold text-lg tracking-wider mb-6">Contact Us</h4>
              <div className="space-y-4">
                <a href="tel:+919876543210" className="flex items-start gap-3 text-gray text-sm hover:text-gold transition-colors group">
                  <Phone className="w-4 h-4 mt-0.5 text-gold/60 group-hover:text-gold" />
                  <span>+91 98765 43210</span>
                </a>
                <a href="mailto:info@hainanhardware.com" className="flex items-start gap-3 text-gray text-sm hover:text-gold transition-colors group">
                  <Mail className="w-4 h-4 mt-0.5 text-gold/60 group-hover:text-gold" />
                  <span>info@hainanhardware.com</span>
                </a>
                <div className="flex items-start gap-3 text-gray text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 text-gold/60" />
                  <span>HAINAN Hardware, Industrial Area, India</span>
                </div>
              </div>

              <div className="mt-6 p-4 border border-gold/10 bg-charcoal/50">
                <h5 className="text-xs text-gray tracking-wider uppercase mb-3">Request a Quote</h5>
                <p className="text-xs text-gray/60 mb-3">Get pricing for bulk orders and custom solutions</p>
                <Link href="/contact" className="btn-primary text-xs w-full justify-center py-2.5">
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 py-6 border-t border-gold/10">
          <div className="flex items-center gap-2 text-xs text-gray">
            <Shield className="w-4 h-4 text-gold/60" />
            <span>ISO 9001:2015 Certified</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray">
            <Award className="w-4 h-4 text-gold/60" />
            <span>50,000+ Cycle Tested</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray">
            <BadgeCheck className="w-4 h-4 text-gold/60" />
            <span>5 Year Warranty</span>
          </div>
        </div>

        <div className="py-6 border-t border-gold/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray/60">
            © {new Date().getFullYear()} HAINAN Hardware. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray/60">
            <Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
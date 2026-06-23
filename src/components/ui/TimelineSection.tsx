'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

export function TimelineSection() {
  const milestones = [
    { year: '2021', title: 'Foundation', desc: 'Built on trust, performance, quality — reliable kitchen drawers and smart accessories' },
    { year: '2022', title: 'Innovation', desc: 'Smarter, durable sliding solutions; silent mechanism technology; improved load capacity' },
    { year: '2023', title: 'Expansion', desc: 'Multi-functional space-saving hardware — from storage solutions to intelligent living solutions' },
    { year: '2024', title: 'Discovery', desc: 'Aluminium Profiles System; new finishes — Swiss Bronze, Dark Grey, Munich Black, Wine Rosegold' },
    { year: '2025', title: 'Luxury', desc: 'Expanded into luxurious wardrobe accessories — premium/luxury hardware segment' },
    { year: '2026', title: 'Complete', desc: 'Complete hardware solutions brand — kitchen to bedroom' },
  ]

  return (
    <div className="relative">
      <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gold/20 hidden lg:block" />
      <div className="space-y-12">
        {milestones.map((m, i) => (
          <motion.div
            key={m.year}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className={`flex flex-col lg:flex-row items-center gap-6 lg:gap-12 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
          >
            <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
              <span className="font-serif text-4xl text-gold/30 font-bold">{m.year}</span>
              <h4 className="font-serif text-xl text-white mt-1 tracking-wide">{m.title}</h4>
              <p className="text-gray text-sm mt-2 max-w-xs mx-auto lg:mx-0">{m.desc}</p>
            </div>
            <div className="relative z-10 w-4 h-4 bg-gold rounded-full border-4 border-black flex-shrink-0" />
            <div className="flex-1 hidden lg:block" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
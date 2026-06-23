'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight, Eye } from 'lucide-react'

interface ProductCardProps {
  name: string
  slug: string
  categorySlug: string
  shortDesc?: string | null
  image?: string | null
  imageAlt?: string | null
  index?: number
}

export function ProductCard({ name, slug, categorySlug, shortDesc, image, imageAlt, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
    >
      <Link href={`/products/${categorySlug}/${slug}`} className="group block">
        <div className="card overflow-hidden">
          <div className="relative aspect-square bg-charcoal overflow-hidden">
            {image ? (
              <Image
                src={image}
                alt={imageAlt || name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-charcoal to-black">
                <div className="w-16 h-16 border border-gold/20 rounded-lg flex items-center justify-center group-hover:border-gold/50 transition-all duration-500">
                  <div className="w-8 h-8 border border-gold/30 rounded-sm group-hover:rotate-45 transition-all duration-500" />
                </div>
              </div>
            )}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="flex items-center gap-2 px-4 py-2 bg-gold text-black text-sm font-medium tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <Eye className="w-4 h-4" /> View Product
              </span>
            </div>
          </div>
          <div className="p-4">
            <h3 className="font-serif text-base text-white group-hover:text-gold transition-colors tracking-wide line-clamp-1">
              {name}
            </h3>
            {shortDesc && (
              <p className="text-gray text-xs mt-1.5 line-clamp-2">{shortDesc}</p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
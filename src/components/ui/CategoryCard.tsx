'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

interface CategoryCardProps {
  name: string
  slug: string
  description?: string | null
  heroImage?: string | null
  productCount?: number
  index?: number
}

export function CategoryCard({ name, slug, description, heroImage, productCount, index = 0 }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link href={`/products/${slug}`} className="group block">
        <div className="card p-0 overflow-hidden">
          <div className="relative aspect-[4/3] bg-charcoal overflow-hidden">
            {heroImage ? (
              <Image
                src={heroImage}
                alt={name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-charcoal to-black">
                <div className="w-20 h-20 border border-gold/20 rounded-lg flex items-center justify-center group-hover:border-gold/50 transition-all duration-500">
                  <div className="w-10 h-10 border border-gold/30 rounded-sm group-hover:border-gold/60 transition-all duration-500 group-hover:rotate-45" />
                </div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-end justify-between">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-white group-hover:text-gold transition-colors tracking-wide">
                    {name}
                  </h3>
                  {description && (
                    <p className="text-gray text-sm mt-1.5 max-w-[250px]">{description}</p>
                  )}
                  {productCount !== undefined && (
                    <p className="text-gold/60 text-xs mt-2 tracking-wider">{productCount} Products</p>
                  )}
                </div>
                <div className="w-10 h-10 flex items-center justify-center border border-gold/30 text-gold group-hover:bg-gold group-hover:text-black transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
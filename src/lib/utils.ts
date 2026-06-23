import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function formatPrice(price: string): string {
  if (!price) return ''
  const num = parseFloat(price.replace(/[^0-9.]/g, ''))
  if (isNaN(num)) return price
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(num)
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function generateMetadataDefaults() {
  return {
    title: { default: 'HAINAN Hardware | Innovation at Work', template: '%s | HAINAN Hardware' },
    description: 'Premium furniture hardware solutions - drawer systems, kitchen hardware, wardrobe accessories, and more. Innovation at work since 2021.',
    keywords: ['furniture hardware', 'drawer systems', 'kitchen hardware', 'wardrobe accessories', 'kitchen organizers', 'HAINAN'],
    authors: [{ name: 'HAINAN Hardware' }],
    creator: 'HAINAN Hardware',
    publisher: 'HAINAN Hardware',
    robots: 'index, follow',
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: 'https://hainanhardware.com',
      siteName: 'HAINAN Hardware',
      title: 'HAINAN Hardware | Innovation at Work',
      description: 'Premium furniture hardware solutions for modern living spaces.',
      images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: 'HAINAN Hardware' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'HAINAN Hardware | Innovation at Work',
      description: 'Premium furniture hardware solutions for modern living spaces.',
      images: ['/og-default.jpg'],
    },
    verification: { google: 'google-site-verification-code' },
  }
}
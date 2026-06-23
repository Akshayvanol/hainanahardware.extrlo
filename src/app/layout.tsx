import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FontLoader } from '@/components/layout/FontLoader'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: {
    default: 'HAINAN Hardware | Premium Furniture Hardware Solutions',
    template: '%s | HAINAN Hardware',
  },
  description: 'HAINAN Hardware — premium furniture hardware solutions for kitchens, wardrobes, and living spaces. Innovation at work since 2021. Drawer systems, hinges, sliding solutions & more.',
  keywords: ['furniture hardware', 'drawer systems', 'kitchen hardware', 'wardrobe accessories', 'kitchen organizers', 'HAINAN', 'furniture fittings', 'soft close hinges', 'drawer runners', 'aluminium profiles'],
  authors: [{ name: 'HAINAN Hardware' }],
  creator: 'HAINAN Hardware',
  publisher: 'HAINAN Hardware',
  metadataBase: new URL('https://hainanhardware.com'),
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://hainanhardware.com',
    siteName: 'HAINAN Hardware',
    title: 'HAINAN Hardware | Premium Furniture Hardware Solutions',
    description: 'Premium furniture hardware solutions for kitchens, wardrobes, and living spaces.',
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: 'HAINAN Hardware' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HAINAN Hardware | Premium Furniture Hardware Solutions',
    description: 'Premium furniture hardware solutions for kitchens, wardrobes, and living spaces.',
    images: ['/og-default.jpg'],
  },
  robots: 'index, follow',
  alternates: { canonical: 'https://hainanhardware.com' },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="min-h-screen bg-black text-white">
        <FontLoader />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
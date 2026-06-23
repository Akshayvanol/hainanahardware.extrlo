import { DefaultSession } from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
    } & DefaultSession['user']
  }
}

export interface ProductWithRelations {
  id: string
  name: string
  slug: string
  shortDesc: string | null
  categoryId: string
  isPublished: boolean
  order: number
  metaTitle: string | null
  metaDescription: string | null
  category: {
    id: string
    name: string
    slug: string
  }
  descriptionPoints: Array<{ id: string; text: string; order: number }>
  images: Array<{ id: string; url: string; altText: string | null; order: number }>
  specColumns: Array<{ id: string; label: string; order: number }>
  specRows: Array<{
    id: string
    order: number
    cells: Array<{ id: string; columnId: string; value: string }>
  }>
}

export interface CategoryWithProducts {
  id: string
  name: string
  slug: string
  description: string | null
  heroImage: string | null
  order: number
  products: Array<{
    id: string
    name: string
    slug: string
    shortDesc: string | null
    images: Array<{ url: string; altText: string | null }>
  }>
}

export interface QuoteRequestWithProduct {
  id: string
  name: string
  email: string
  phone: string
  message: string | null
  status: string
  createdAt: Date
  product: { id: string; name: string; slug: string } | null
}

export interface SiteSettings {
  id: string
  catalogueFileUrl: string | null
  contactEmail: string | null
  contactPhone: string | null
  contactAddress: string | null
  facebookUrl: string | null
  instagramUrl: string | null
  linkedinUrl: string | null
  youtubeUrl: string | null
}
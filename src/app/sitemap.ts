import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://hainanhardware.com'

  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 1 },
    { url: `${baseUrl}/products`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/gallery`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/catalogue`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
  ]

  try {
    const categories = await prisma.category.findMany({
      select: { slug: true, updatedAt: true },
    })

    const categoryPages = categories.map((cat) => ({
      url: `${baseUrl}/products/${cat.slug}`,
      lastModified: cat.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))

    const products = await prisma.product.findMany({
      where: { isPublished: true },
      select: { slug: true, category: { select: { slug: true } }, updatedAt: true },
    })

    const productPages = products.map((prod) => ({
      url: `${baseUrl}/products/${prod.category.slug}/${prod.slug}`,
      lastModified: prod.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))

    return [...staticPages, ...categoryPages, ...productPages]
  } catch (error) {
    return staticPages
  }
}
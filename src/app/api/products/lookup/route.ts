import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const categorySlug = searchParams.get('category')
    const productSlug = searchParams.get('product')

    if (!categorySlug || !productSlug) {
      return NextResponse.json({ error: 'category and product params required' }, { status: 400 })
    }

    const category = await prisma.category.findUnique({
      where: { slug: categorySlug },
      select: { id: true, name: true, slug: true },
    })

    if (!category) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 })
    }

    const product = await prisma.product.findFirst({
      where: {
        slug: productSlug,
        categoryId: category.id,
        isPublished: true,
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        descriptionPoints: { orderBy: { order: 'asc' } },
        images: { orderBy: { order: 'asc' } },
        specColumns: { orderBy: { order: 'asc' } },
        specRows: { orderBy: { order: 'asc' }, include: { cells: true } },
      },
    })

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    return NextResponse.json(product)
  } catch (error) {
    console.error('Product lookup error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

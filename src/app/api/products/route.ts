import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const categorySlug = searchParams.get('category')
    const search = searchParams.get('search')

    const where: any = { isPublished: true }
    if (categorySlug) {
      where.category = { slug: categorySlug }
    }
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { shortDesc: { contains: search } },
      ]
    }

    const products = await prisma.product.findMany({
      where,
      orderBy: { order: 'asc' },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        images: { take: 1, orderBy: { order: 'asc' } },
      },
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error('Products GET error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await request.json()
    const { name, slug, categoryId, shortDesc, descriptionPoints, images, specColumns, specRows, isPublished, order, metaTitle, metaDescription } = body

    if (!name || !slug || !categoryId) {
      return NextResponse.json({ error: 'Name, slug and category are required' }, { status: 400 })
    }

    const existing = await prisma.product.findUnique({ where: { slug } })
    if (existing) {
      return NextResponse.json({ error: 'Product with this slug already exists' }, { status: 409 })
    }

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        categoryId,
        shortDesc,
        isPublished: isPublished !== false,
        order: order || 0,
        metaTitle,
        metaDescription,
        descriptionPoints: {
          create: (descriptionPoints || []).map((text: string, i: number) => ({ text, order: i })),
        },
        images: {
          create: (images || []).filter((img: any) => img.url?.trim()).map((img: any, i: number) => ({
            url: img.url,
            altText: img.altText || null,
            order: i,
          })),
        },
        specColumns: {
          create: (specColumns || []).map((col: any, i: number) => ({
            label: col.label,
            order: i,
          })),
        },
        specRows: {
          create: (specRows || []).map((row: any, rowIdx: number) => ({
            order: rowIdx,
            imageUrl: row.imageUrl || null,
            cells: {
              create: (row.cells || []).map((cell: any) => ({
                columnId: cell.columnId,
                value: cell.value,
              })),
            },
          })),
        },
      },
      include: {
        descriptionPoints: true,
        images: true,
        specColumns: true,
        specRows: { include: { cells: true } },
      },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('Products POST error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
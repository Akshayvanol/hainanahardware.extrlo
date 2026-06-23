import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: params.id },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        descriptionPoints: { orderBy: { order: 'asc' } },
        images: { orderBy: { order: 'asc' } },
        specColumns: { orderBy: { order: 'asc' } },
        specRows: { orderBy: { order: 'asc' }, include: { cells: true } },
      },
    })
    if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(product)
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await request.json()
    const { name, slug, categoryId, shortDesc, descriptionPoints, images, specColumns, specRows, isPublished, order, metaTitle, metaDescription } = body

    await prisma.productSpecCell.deleteMany({ where: { row: { product: { id: params.id } } } })
    await prisma.productSpecRow.deleteMany({ where: { product: { id: params.id } } })
    await prisma.productSpecColumn.deleteMany({ where: { product: { id: params.id } } })
    await prisma.productDescriptionPoint.deleteMany({ where: { product: { id: params.id } } })
    await prisma.productImage.deleteMany({ where: { product: { id: params.id } } })

    const product = await prisma.product.update({
      where: { id: params.id },
      data: {
        name, slug, categoryId, shortDesc, isPublished, order: order || 0, metaTitle, metaDescription,
        descriptionPoints: { create: (descriptionPoints || []).filter((t: string) => t.trim()).map((text: string, i: number) => ({ text, order: i })) },
        images: { create: (images || []).filter((img: any) => img.url).map((img: any, i: number) => ({ url: img.url, altText: img.altText || null, order: i })) },
        specColumns: { create: (specColumns || []).map((col: any, i: number) => ({ label: col.label, order: i })) },
      },
      include: { specColumns: true },
    })

    for (let rowIdx = 0; rowIdx < (specRows || []).length; rowIdx++) {
      const row = specRows[rowIdx]
      const createdRow = await prisma.productSpecRow.create({
        data: { productId: params.id, order: rowIdx, imageUrl: row.imageUrl || null },
      })
      for (const cell of row.cells) {
        const matchingCol = specColumns.find((c: any) => c.id === cell.columnId)
        if (!matchingCol) continue
        const dbCol = product.specColumns.find(c => c.label === matchingCol.label)
        if (!dbCol) continue
        await prisma.productSpecCell.create({
          data: { rowId: createdRow.id, columnId: dbCol.id, value: cell.value },
        })
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Product PUT error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await request.json()
    const product = await prisma.product.update({
      where: { id: params.id },
      data: body,
    })
    return NextResponse.json(product)
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    await prisma.product.delete({ where: { id: params.id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
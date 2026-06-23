import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, message, productId, type } = body

    if (!name || !email || !phone) {
      return NextResponse.json({ error: 'Name, email and phone are required' }, { status: 400 })
    }

    const quoteRequest = await prisma.quoteRequest.create({
      data: {
        name,
        email,
        phone,
        message: type === 'catalogue-download' ? `[Catalogue Download] ${message || ''}` : message || '',
        productId: productId || null,
        status: 'new',
      },
    })

    return NextResponse.json({ success: true, id: quoteRequest.id })
  } catch (error) {
    console.error('Quote API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')

    const where = status ? { status } : {}

    const quotes = await prisma.quoteRequest.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { product: { select: { id: true, name: true, slug: true } } },
    })

    return NextResponse.json(quotes)
  } catch (error) {
    console.error('Quote GET error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET() {
  try {
    let settings = await prisma.siteSettings.findFirst()
    if (!settings) {
      settings = await prisma.siteSettings.create({ data: {} })
    }
    return NextResponse.json(settings)
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await request.json()
    let settings = await prisma.siteSettings.findFirst()
    if (!settings) {
      settings = await prisma.siteSettings.create({ data: {} })
    }

    const updated = await prisma.siteSettings.update({
      where: { id: settings.id },
      data: body,
    })
    return NextResponse.json(updated)
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { v2 as cloudinary } from 'cloudinary'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    })

    const result = await cloudinary.api.resources({
      type: 'upload',
      prefix: 'hainan',
      max_results: 500,
    })

    const images = (result.resources || []).map((r: any) => r.secure_url)
    images.reverse()

    return NextResponse.json({ images })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to list media' }, { status: 500 })
  }
}

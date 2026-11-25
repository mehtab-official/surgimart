import { NextRequest, NextResponse } from 'next/server'
import { DEFAULT_FEATURED_PRODUCTS, type FeaturedProductItem } from '@/types'
import { auth } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import { getContent, setContent } from '@/lib/site-content'

const KEY = 'featured-products'

export async function GET() {
  try {
    const items = await getContent(KEY, DEFAULT_FEATURED_PRODUCTS)
    return NextResponse.json({ items })
  } catch (_error) {
    return NextResponse.json({ error: 'Failed to fetch featured products' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized: Admin access required' }, { status: 401 })
    }

    const body = await req.json()
    const { items } = body

    if (!Array.isArray(items)) {
      return NextResponse.json({ error: 'Invalid payload, expected array of items' }, { status: 400 })
    }

    await setContent(KEY, items as FeaturedProductItem[])
    revalidatePath('/')
    return NextResponse.json({ success: true, items })
  } catch (error) {
    console.error('[Featured Products API Error]:', error)
    return NextResponse.json({ error: 'Failed to save featured products' }, { status: 500 })
  }
}

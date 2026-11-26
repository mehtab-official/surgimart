import { NextRequest, NextResponse } from 'next/server'
import { DEFAULT_SHOWCASE_SLIDES, type ShowcaseItem } from '@/types'
import { auth } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import { getContent, setContent } from '@/lib/site-content'

// DB-backed (survives redeploys / read-only filesystems); previously in-memory + local file.
const getShowcaseItems = () => getContent<ShowcaseItem[]>('showcase', DEFAULT_SHOWCASE_SLIDES)

export async function GET() {
  try {
    const items = await getShowcaseItems()
    return NextResponse.json({ items })
  } catch (_error) {
    return NextResponse.json({ error: 'Failed to fetch showcase items' }, { status: 500 })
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

    await setContent('showcase', items)
    revalidatePath('/')
    return NextResponse.json({ success: true, items })
  } catch (error) {
    console.error('[Showcase API Error]:', error)
    return NextResponse.json({ error: 'Failed to save showcase items' }, { status: 500 })
  }
}

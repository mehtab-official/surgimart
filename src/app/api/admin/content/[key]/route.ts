import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { auth } from '@/lib/auth'
import { CONTENT_DEFAULTS, type ContentKey } from '@/lib/home-content'
import { getContent, setContent } from '@/lib/site-content'

type Ctx = { params: Promise<{ key: string }> }
const valid = (k: string): k is ContentKey => k in CONTENT_DEFAULTS

export async function GET(_req: NextRequest, { params }: Ctx) {
  const { key } = await params
  if (!valid(key)) return NextResponse.json({ error: 'Unknown key' }, { status: 404 })
  return NextResponse.json({ data: await getContent(key, CONTENT_DEFAULTS[key]) })
}

export async function POST(req: NextRequest, { params }: Ctx) {
  const session = await auth()
  if (session?.user?.role !== 'admin') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { key } = await params
  if (!valid(key)) return NextResponse.json({ error: 'Unknown key' }, { status: 404 })
  const { data } = await req.json()
  if (key === 'events' ? !Array.isArray(data) : !Array.isArray(data?.steps)) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
  }
  await setContent(key, data)
  revalidatePath('/')
  return NextResponse.json({ success: true })
}

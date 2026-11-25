import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

export default auth((req) => {
  const { pathname } = req.nextUrl
  const session = req.auth

  if (pathname.startsWith('/account') && !session) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // Public read endpoints used by the homepage (Hero showcase, Featured products)
  const publicRead = req.method === 'GET' && /^\/api\/admin\/(showcase|featured-products|content\/[\w-]+)$/.test(pathname)

  if (pathname.startsWith('/api/admin') && !publicRead && session?.user?.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
  }

  if (pathname.startsWith('/admin') && session?.user?.role !== 'admin') {
    return NextResponse.redirect(new URL('/', req.url))
  }
})

export const config = { matcher: ['/account/:path*', '/admin/:path*', '/api/admin/:path*'] }

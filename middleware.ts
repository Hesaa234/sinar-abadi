import { NextRequest, NextResponse } from 'next/server'
import { verifyAdminToken, COOKIE_NAME } from '@/lib/auth'

export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname

  // Protect /admin/dashboard routes
  if (path.startsWith('/admin/dashboard')) {
    const token = req.cookies.get(COOKIE_NAME)?.value
    if (!token || !(await verifyAdminToken(token))) {
      return NextResponse.redirect(new URL('/admin/login', req.url))
    }
  }

  // Redirect logged-in admin away from login page
  if (path === '/admin/login') {
    const token = req.cookies.get(COOKIE_NAME)?.value
    if (token && (await verifyAdminToken(token))) {
      return NextResponse.redirect(new URL('/admin/dashboard', req.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}

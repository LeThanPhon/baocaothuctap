import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Get current user from cookie or header
  // Trong production, nên dùng JWT token thay vì localStorage
  
  const path = request.nextUrl.pathname

  // Public paths
  const publicPaths = ['/', '/about', '/services', '/projects', '/news', '/contact', '/quote', '/login', '/register']
  const isPublicPath = publicPaths.some(p => path === p || path.startsWith('/api'))

  if (isPublicPath) {
    return NextResponse.next()
  }

  // Check if accessing protected routes
  const isUserPath = path.startsWith('/user')
  const isAdminPath = path.startsWith('/admin')

  // For now, we'll allow access since we're using localStorage for auth
  // In production, check JWT token here
  if (isUserPath || isAdminPath) {
    // You would check JWT token here in production
    // const token = request.cookies.get('auth-token')
    // if (!token) {
    //   return NextResponse.redirect(new URL('/login', request.url))
    // }
    
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
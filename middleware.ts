import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { ACCESS_TOKEN_COOKIE } from '@/lib/auth-cookies'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isProtectedRoute =
    pathname.startsWith('/profile') || pathname.startsWith('/admin')

  if (!isProtectedRoute) {
    return NextResponse.next()
  }

  const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value

  if (!accessToken) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(accessToken)

  if (error || !user) {
    const response = NextResponse.redirect(new URL('/login', request.url))
    response.cookies.delete(ACCESS_TOKEN_COOKIE)
    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/profile/:path*', '/admin/:path*'],
}

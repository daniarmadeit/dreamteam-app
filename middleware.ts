import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Временно отключаем middleware для отладки
  // TODO: вернуть проверку после настройки auth
  return NextResponse.next()

  // Защита роута /profile
  // if (pathname.startsWith('/profile')) {
  //   // Проверка auth будет добавлена позже
  // }
}

export const config = {
  matcher: ['/profile/:path*'],
}

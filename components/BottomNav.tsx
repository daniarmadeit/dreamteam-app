'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Briefcase, User } from 'lucide-react'

export function BottomNav() {
  const pathname = usePathname()

  // Скрываем меню на странице логина
  if (pathname === '/login') {
    return null
  }

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(path)
  }

  const navItems = [
    {
      href: '/',
      icon: Home,
      label: '首页',
    },
    {
      href: '/services',
      icon: Briefcase,
      label: '服务',
    },
    {
      href: '/profile',
      icon: User,
      label: '我的',
    },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-300 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)

            return (
              <Link key={item.href} href={item.href}>
                <div className="flex flex-col items-center gap-1 cursor-pointer">
                  <Icon
                    size={24}
                    className={active ? 'text-primary-400' : 'text-neutral-500'}
                  />
                  <span
                    className={`text-xs font-medium ${
                      active ? 'text-primary-400' : 'text-neutral-500'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

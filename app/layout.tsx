import type { Metadata } from 'next'
import './globals.css'
import { BottomNav } from '@/components/BottomNav'

export const metadata: Metadata = {
  title: 'DreamTeam - Недвижимость в Алматы',
  description: 'Платформа недвижимости для китайских инвесторов',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="pb-16">
        {children}
        <BottomNav />
      </body>
    </html>
  )
}

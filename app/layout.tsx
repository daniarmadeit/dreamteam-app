import type { Metadata } from 'next'
import './globals.css'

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
      <body>{children}</body>
    </html>
  )
}

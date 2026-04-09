'use client'

import { Header } from '@/components/Header'
import { ServicesGrid } from '@/components/ServicesGrid'
import { BottomNav } from '@/components/BottomNav'

export default function ServicesPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-neutral-100 pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-semibold text-neutral-900 mb-6">
            服务
          </h1>

          <ServicesGrid />
        </div>
      </main>

      <BottomNav />
    </>
  )
}

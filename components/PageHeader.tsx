'use client'

import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

interface PageHeaderProps {
  title: string
  showBackButton?: boolean
}

export function PageHeader({ title, showBackButton = false }: PageHeaderProps) {
  const router = useRouter()

  return (
    <div className="fixed top-0 left-0 right-0 bg-white border-b border-neutral-300 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-center relative">
        {showBackButton && (
          <button
            onClick={() => router.back()}
            className="absolute left-4 text-neutral-900 hover:text-primary-400 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
        )}
        <h1 className="text-xl font-semibold text-neutral-900">{title}</h1>
      </div>
    </div>
  )
}

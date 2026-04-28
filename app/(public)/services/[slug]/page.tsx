'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { PageHeader } from '@/components/PageHeader'
import { LeadForm } from '@/components/LeadForm'
import { Button } from '@/components/ui'
import { getServiceBySlug } from '@/lib/api/services'
import { Service } from '@/lib/types'

export default function ServicePage() {
  const params = useParams()
  const slug = params.slug as string

  const [service, setService] = useState<Service | null>(null)
  const [loading, setLoading] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)

  useEffect(() => {
    const fetchService = async () => {
      const data = await getServiceBySlug(slug)
      setService(data)
      setLoading(false)
    }
    fetchService()
  }, [slug])

  if (loading) {
    return (
      <main className="min-h-screen bg-neutral-100 flex items-center justify-center">
        <p className="text-neutral-600">加载中...</p>
      </main>
    )
  }

  if (!service) {
    return (
      <main className="min-h-screen bg-neutral-100 flex items-center justify-center">
        <p className="text-neutral-600">服务未找到</p>
      </main>
    )
  }

  // Split description by double newlines to create paragraphs
  const paragraphs = service.description?.split('\n\n').filter(p => p.trim()) || []

  return (
    <main className="min-h-screen bg-neutral-100">
      <PageHeader title={service.title} showBackButton />

      <div className="max-w-4xl mx-auto px-4 py-6 pt-20 pb-44">
        {/* Изображение */}
        {service.image && (
          <div className="aspect-video bg-neutral-300 rounded-xl overflow-hidden mb-6">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Описание */}
        <div className="bg-white rounded-xl p-6 mb-6">
          <h2 className="text-2xl font-semibold text-neutral-900 mb-4">
            {service.title}
          </h2>
          <div className="space-y-4">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="text-base text-neutral-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Кнопка */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-neutral-300 p-4 z-40">
        <div className="max-w-4xl mx-auto">
          <Button
            onClick={() => setIsFormOpen(true)}
            size="lg"
            className="w-full"
          >
            咨询服务
          </Button>
        </div>
      </div>

      {/* Лид-форма */}
      <LeadForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        type="service"
        sourceId={service.id}
        sourceName={service.title}
      />
    </main>
  )
}

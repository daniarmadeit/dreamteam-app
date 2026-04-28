'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { BottomNav } from '@/components/BottomNav'
import { getPublishedServices } from '@/lib/api/services'
import { Service } from '@/lib/types'
import { DollarSign, FileText, Scale, Camera } from 'lucide-react'

const getServiceIcon = (slug: string) => {
  const iconMap: Record<string, React.ReactNode> = {
    'currency-exchange': <DollarSign size={32} />,
    'business-registration': <FileText size={32} />,
    'legal-support': <Scale size={32} />,
    'product-marketing': <Camera size={32} />,
  }
  return iconMap[slug] || <FileText size={32} />
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServices = async () => {
      const data = await getPublishedServices()
      setServices(data)
      setLoading(false)
    }
    fetchServices()
  }, [])

  return (
    <>
      <Header />

      <main className="min-h-screen bg-neutral-100 pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-semibold text-neutral-900 mb-6">
            服务
          </h1>

          {loading ? (
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                  <div className="w-16 h-16 bg-neutral-200 rounded-xl mb-4" />
                  <div className="h-5 bg-neutral-200 rounded mb-2" />
                  <div className="h-4 bg-neutral-200 rounded" />
                </div>
              ))}
            </div>
          ) : services.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-neutral-600">暂无服务</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {services.map((service) => (
                <Link key={service.id} href={`/services/${service.slug}`}>
                  <div className="bg-white rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="w-16 h-16 bg-neutral-100 rounded-xl flex items-center justify-center text-neutral-700 mb-4">
                      {getServiceIcon(service.slug)}
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                      {service.title}
                    </h3>
                    {service.description && (
                      <p className="text-sm text-neutral-600 line-clamp-2">
                        {service.description.split('\n\n')[0]}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>

      <BottomNav />
    </>
  )
}

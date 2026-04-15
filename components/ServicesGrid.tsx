'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { DollarSign, FileText, Scale, Plus } from 'lucide-react'
import { Modal } from '@/components/ui'
import { getPublishedServices } from '@/lib/api/services'
import { Service } from '@/lib/types'

interface ServiceCardProps {
  title: string
  href: string
  icon: React.ReactNode
  isComingSoon?: boolean
}

function ServiceCard({ title, href, icon, isComingSoon, onClick }: ServiceCardProps & { onClick?: () => void }) {
  if (isComingSoon) {
    return (
      <button onClick={onClick} className="w-full">
        <div className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-16 h-16 bg-neutral-200 rounded-xl flex items-center justify-center text-neutral-700">
            {icon}
          </div>
          <p className="text-xs font-medium text-neutral-900 text-center leading-tight">
            {title}
          </p>
        </div>
      </button>
    )
  }

  return (
    <Link href={href}>
      <div className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
        <div className="w-16 h-16 bg-neutral-200 rounded-xl flex items-center justify-center text-neutral-700">
          {icon}
        </div>
        <p className="text-xs font-medium text-neutral-900 text-center leading-tight">
          {title}
        </p>
      </div>
    </Link>
  )
}

// Icon mapping for services
const getServiceIcon = (slug: string) => {
  const iconMap: Record<string, React.ReactNode> = {
    'currency-exchange': <DollarSign size={28} />,
    'business-registration': <FileText size={28} />,
    'legal-support': <Scale size={28} />,
  }
  return iconMap[slug] || <FileText size={28} />
}

export function ServicesGrid() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [isComingSoonOpen, setIsComingSoonOpen] = useState(false)

  useEffect(() => {
    const fetchServices = async () => {
      const data = await getPublishedServices()
      setServices(data)
      setLoading(false)
    }
    fetchServices()
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-4 gap-4">
        <div className="flex flex-col items-center gap-2">
          <div className="w-16 h-16 bg-neutral-200 rounded-xl animate-pulse" />
          <div className="w-12 h-3 bg-neutral-200 rounded animate-pulse" />
        </div>
      </div>
    )
  }

  const serviceCards = services.slice(0, 3).map(service => ({
    title: service.title,
    href: `/services/${service.slug}`,
    icon: getServiceIcon(service.slug),
  }))

  // Add "View All" button if there are more than 3 services
  if (services.length > 3) {
    serviceCards.push({
      title: '全部服务',
      href: '/services',
      icon: <Plus size={28} />,
    })
  }

  return (
    <>
      <div className="grid grid-cols-4 gap-4">
        {serviceCards.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>

      <Modal isOpen={isComingSoonOpen} onClose={() => setIsComingSoonOpen(false)}>
        <div className="text-center py-8">
          <div className="text-6xl mb-4">🚀</div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-3">
            即将推出
          </h2>
          <p className="text-base text-neutral-700">
            更多服务正在开发中，敬请期待！
          </p>
        </div>
      </Modal>
    </>
  )
}

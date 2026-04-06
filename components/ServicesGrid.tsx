'use client'

import { useState } from 'react'
import Link from 'next/link'
import { DollarSign, FileText, Scale, Plus } from 'lucide-react'
import { Modal } from '@/components/ui'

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

export function ServicesGrid() {
  const [isComingSoonOpen, setIsComingSoonOpen] = useState(false)

  const services = [
    {
      title: '货币兑换',
      href: '/services/currency-exchange',
      icon: <DollarSign size={28} />,
    },
    {
      title: '企业注册',
      href: '/services/business-registration',
      icon: <FileText size={28} />,
    },
    {
      title: '法律支持',
      href: '/services/legal-support',
      icon: <Scale size={28} />,
    },
    {
      title: '全部服务',
      href: '/services',
      icon: <Plus size={28} />,
      isComingSoon: true,
    },
  ]

  return (
    <>
      <div className="grid grid-cols-4 gap-4">
        {services.map((service) => (
          <ServiceCard
            key={service.title}
            {...service}
            onClick={service.isComingSoon ? () => setIsComingSoonOpen(true) : undefined}
          />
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

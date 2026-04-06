'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { PageHeader } from '@/components/PageHeader'
import { LeadForm } from '@/components/LeadForm'
import { Button } from '@/components/ui'

const SERVICES_DATA = {
  'currency-exchange': {
    title: '货币兑换',
    description: [
      '在阿拉木图投资或生活，货币兑换是您经常面临的问题。银行排队时间长，汇率不透明，让每次兑换都成为烦恼。',
      '我们提供快速便捷的货币兑换服务，支持人民币、美元、坚戈等多种货币。优惠的汇率，无需排队，5分钟完成交易。',
      '专业团队随时为您服务，大额兑换享受VIP专属通道。立即咨询，让您的资金流转更加自由。',
    ],
    image: 'https://images.unsplash.com/photo-1559526324-593bc073d938?w=800',
  },
  'business-registration': {
    title: '企业注册',
    description: [
      '想在哈萨克斯坦开展业务，却被复杂的注册流程和语言障碍困扰？文件准备、法律条款、政府审批，每一步都充满不确定性。',
      '我们提供一站式企业注册服务，从公司类型选择到完成注册，全程中文指导。资深顾问熟悉当地法规，帮您规避风险，最快7天完成注册。',
      '超过500家中资企业选择我们的服务。专业、高效、透明，让您的事业在哈萨克斯坦顺利起步。',
    ],
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800',
  },
  'legal-support': {
    title: '法律支持',
    description: [
      '房地产交易涉及大额资金，合同陷阱、产权纠纷、税务风险随时可能出现。语言不通，法律不熟，每一步都如履薄冰。',
      '我们的律师团队精通中哈两国法律，为您的每笔交易提供全程法律保障。合同审核、产权调查、纠纷解决，确保您的权益100%受保护。',
      '已成功处理超过1000起房产交易案件，零纠纷记录。专业护航，让您的投资安心无忧。',
    ],
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800',
  },
}

export default function ServicePage() {
  const params = useParams()
  const slug = params.slug as string
  const service = SERVICES_DATA[slug as keyof typeof SERVICES_DATA]

  const [isFormOpen, setIsFormOpen] = useState(false)

  if (!service) {
    return (
      <main className="min-h-screen bg-neutral-100 flex items-center justify-center">
        <p className="text-neutral-600">服务未找到</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-neutral-100">
      <PageHeader title={service.title} showBackButton />

      <div className="max-w-4xl mx-auto px-4 py-6 pt-20 pb-24">
        {/* Изображение */}
        <div className="aspect-video bg-neutral-300 rounded-xl overflow-hidden mb-6">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Описание */}
        <div className="bg-white rounded-xl p-6 mb-6">
          <h2 className="text-2xl font-semibold text-neutral-900 mb-4">
            {service.title}
          </h2>
          <div className="space-y-4">
            {service.description.map((paragraph, index) => (
              <p key={index} className="text-base text-neutral-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Кнопка */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-300 p-4">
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
        sourceId={slug}
        sourceName={service.title}
      />
    </main>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Service } from '@/lib/types'
import { getServiceById } from '@/lib/api/services'
import { ServiceForm } from '@/components/admin/ServiceForm'

export default function EditServicePage() {
  const params = useParams()
  const id = params.id as string

  const [service, setService] = useState<Service | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchService = async () => {
      const data = await getServiceById(id)
      setService(data)
      setLoading(false)
    }
    fetchService()
  }, [id])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-neutral-600">加载中...</p>
      </div>
    )
  }

  if (!service) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-neutral-600">服务未找到</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold text-neutral-900 mb-6">编辑服务</h2>
      <div className="bg-white rounded-xl p-6">
        <ServiceForm service={service} />
      </div>
    </div>
  )
}

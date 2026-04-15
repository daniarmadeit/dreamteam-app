'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Service } from '@/lib/types'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui'
import { Plus, Pencil, Eye, EyeOff } from 'lucide-react'

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && data) {
      setServices(data)
    }
    setLoading(false)
  }

  const toggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'published' ? 'draft' : 'published'
    const { error } = await supabase
      .from('services')
      .update({ status: newStatus })
      .eq('id', id)

    if (!error) {
      fetchServices()
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <p className="text-neutral-600">加载中...</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-neutral-900">服务列表</h2>
        <Link href="/admin/services/create">
          <Button>
            <Plus size={20} className="mr-2" />
            添加服务
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-neutral-100 border-b border-neutral-300">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900">标题</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Slug</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900">状态</th>
              <th className="px-4 py-3 text-right text-sm font-semibold text-neutral-900">操作</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.id} className="border-b border-neutral-200 last:border-0">
                <td className="px-4 py-4">
                  <p className="text-sm font-medium text-neutral-900">{service.title}</p>
                </td>
                <td className="px-4 py-4">
                  <p className="text-sm text-neutral-700 font-mono">{service.slug}</p>
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`inline-block px-2 py-1 text-xs font-medium rounded ${
                      service.status === 'published'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-neutral-200 text-neutral-700'
                    }`}
                  >
                    {service.status === 'published' ? '已发布' : '草稿'}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/admin/services/${service.id}`}>
                      <button className="p-2 text-neutral-700 hover:text-primary-400 transition-colors">
                        <Pencil size={18} />
                      </button>
                    </Link>
                    <button
                      onClick={() => toggleStatus(service.id, service.status)}
                      className="p-2 text-neutral-700 hover:text-primary-400 transition-colors"
                    >
                      {service.status === 'published' ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {services.length === 0 && (
        <div className="text-center py-12">
          <p className="text-neutral-600 mb-4">暂无服务</p>
          <Link href="/admin/services/create">
            <Button>添加第一个服务</Button>
          </Link>
        </div>
      )}
    </div>
  )
}

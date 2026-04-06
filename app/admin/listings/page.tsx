'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Listing } from '@/lib/types'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui'
import { Plus, Pencil, Eye, EyeOff } from 'lucide-react'

export default function AdminListingsPage() {
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchListings()
  }, [])

  const fetchListings = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('listings')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && data) {
      setListings(data)
    }
    setLoading(false)
  }

  const toggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'published' ? 'draft' : 'published'
    const { error } = await supabase
      .from('listings')
      .update({ status: newStatus })
      .eq('id', id)

    if (!error) {
      fetchListings()
    }
  }

  const getPropertyTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      commercial: '商业',
      residential: '住宅',
      land: '土地',
    }
    return labels[type] || type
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
        <h2 className="text-2xl font-semibold text-neutral-900">房源列表</h2>
        <Link href="/admin/listings/create">
          <Button>
            <Plus size={20} className="mr-2" />
            添加房源
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-neutral-100 border-b border-neutral-300">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900">标题</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900">类型</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900">价格 (USD)</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900">地区</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-900">状态</th>
              <th className="px-4 py-3 text-right text-sm font-semibold text-neutral-900">操作</th>
            </tr>
          </thead>
          <tbody>
            {listings.map((listing) => (
              <tr key={listing.id} className="border-b border-neutral-200 last:border-0">
                <td className="px-4 py-4">
                  <p className="text-sm font-medium text-neutral-900">{listing.title}</p>
                </td>
                <td className="px-4 py-4">
                  <p className="text-sm text-neutral-700">{getPropertyTypeLabel(listing.property_type)}</p>
                </td>
                <td className="px-4 py-4">
                  <p className="text-sm text-neutral-700">${listing.price_usd.toLocaleString()}</p>
                </td>
                <td className="px-4 py-4">
                  <p className="text-sm text-neutral-700">{listing.district || '-'}</p>
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`inline-block px-2 py-1 text-xs font-medium rounded ${
                      listing.status === 'published'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-neutral-200 text-neutral-700'
                    }`}
                  >
                    {listing.status === 'published' ? '已发布' : '草稿'}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/admin/listings/${listing.id}`}>
                      <button className="p-2 text-neutral-700 hover:text-primary-400 transition-colors">
                        <Pencil size={18} />
                      </button>
                    </Link>
                    <button
                      onClick={() => toggleStatus(listing.id, listing.status)}
                      className="p-2 text-neutral-700 hover:text-primary-400 transition-colors"
                    >
                      {listing.status === 'published' ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {listings.length === 0 && (
        <div className="text-center py-12">
          <p className="text-neutral-600 mb-4">暂无房源</p>
          <Link href="/admin/listings/create">
            <Button>添加第一个房源</Button>
          </Link>
        </div>
      )}
    </div>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabaseAuth } from '@/lib/supabase-auth'
import { supabase } from '@/lib/supabase'
import { clearAuthCookies } from '@/lib/auth-cookies'
import { Plus, Edit, Trash2, LogOut } from 'lucide-react'

type Listing = {
  id: string
  title: string
  property_type: 'commercial' | 'residential' | 'land'
  price_usd: number
  area: number
  district: string
  status: 'draft' | 'published'
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkUser()
    loadListings()
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabaseAuth.auth.getUser()
    if (!user) {
      router.push('/login')
      return
    }
    setUser(user)
  }

  const loadListings = async () => {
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

  const handleLogout = async () => {
    await supabaseAuth.auth.signOut()
    clearAuthCookies()
    router.push('/login')
  }

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个房源吗？')) return

    const { error } = await supabase
      .from('listings')
      .delete()
      .eq('id', id)

    if (!error) {
      loadListings()
    }
  }

  const propertyTypeLabels = {
    commercial: '商业',
    residential: '住宅',
    land: '土地'
  }

  const statusLabels = {
    draft: '草稿',
    published: '已发布'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-100 flex items-center justify-center">
        <div className="text-neutral-600">加载中...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-100 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-neutral-300">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-neutral-900">
            我的房源
          </h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-neutral-700 hover:text-neutral-900 transition-colors"
          >
            <LogOut size={20} />
            <span className="hidden sm:inline">退出</span>
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Add Button */}
        <div className="mb-6">
          <button
            onClick={() => router.push('/profile/new')}
            className="flex items-center gap-2 bg-primary-400 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-500 transition-colors"
          >
            <Plus size={20} />
            <span>添加新房源</span>
          </button>
        </div>

        {/* User Info */}
        {user && (
          <div className="bg-white rounded-2xl p-6 mb-6">
            <div className="text-sm text-neutral-600 mb-1">登录账号</div>
            <div className="font-medium text-neutral-900">{user.email}</div>
          </div>
        )}

        {/* Listings Table */}
        <div className="bg-white rounded-2xl overflow-hidden">
          {listings.length === 0 ? (
            <div className="p-12 text-center text-neutral-600">
              还没有房源，点击上方按钮添加第一个房源
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-100 border-b border-neutral-300">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-neutral-700">
                      标题
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-neutral-700">
                      类型
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-neutral-700">
                      地区
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-neutral-700">
                      价格
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-neutral-700">
                      面积
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-neutral-700">
                      状态
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-medium text-neutral-700">
                      操作
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {listings.map((listing) => (
                    <tr key={listing.id} className="hover:bg-neutral-50 transition-colors">
                      <td className="px-6 py-4 text-sm text-neutral-900">
                        {listing.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-neutral-700">
                        {propertyTypeLabels[listing.property_type]}
                      </td>
                      <td className="px-6 py-4 text-sm text-neutral-700">
                        {listing.district}
                      </td>
                      <td className="px-6 py-4 text-sm text-neutral-700">
                        ${listing.price_usd.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-neutral-700">
                        {listing.area}m²
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          listing.status === 'published'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-neutral-200 text-neutral-700'
                        }`}>
                          {statusLabels[listing.status]}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => router.push(`/profile/edit/${listing.id}`)}
                            className="p-2 text-primary-400 hover:bg-primary-50 rounded-lg transition-colors"
                            title="编辑"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(listing.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="删除"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

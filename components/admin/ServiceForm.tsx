'use client'

import { useState, FormEvent, ChangeEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Service } from '@/lib/types'
import { supabase } from '@/lib/supabase'
import { Button, Input } from '@/components/ui'
import { X, Upload } from 'lucide-react'

interface ServiceFormProps {
  service?: Service
}

export function ServiceForm({ service }: ServiceFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)

  const [formData, setFormData] = useState({
    title: service?.title || '',
    slug: service?.slug || '',
    description: service?.description || '',
    status: service?.status || 'draft',
  })

  const [image, setImage] = useState<string>(service?.image || '')

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)

    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`
    const filePath = `services/${fileName}`

    const { data, error } = await supabase.storage
      .from('images')
      .upload(filePath, file)

    if (!error && data) {
      const { data: urlData } = supabase.storage
        .from('images')
        .getPublicUrl(filePath)

      setImage(urlData.publicUrl)
    }

    setUploading(false)
  }

  const removeImage = () => {
    setImage('')
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const payload = {
      ...formData,
      image,
      updated_at: new Date().toISOString(),
    }

    let error

    if (service) {
      const { error: updateError } = await supabase
        .from('services')
        .update(payload)
        .eq('id', service.id)
      error = updateError
    } else {
      const { error: insertError } = await supabase
        .from('services')
        .insert([{ ...payload, created_at: new Date().toISOString() }])
      error = insertError
    }

    setLoading(false)

    if (!error) {
      router.push('/admin/services')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-neutral-900 mb-2">
          标题 *
        </label>
        <Input
          name="title"
          value={formData.title}
          onChange={handleInputChange}
          required
          placeholder="例如：货币兑换"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-900 mb-2">
          Slug * (URL标识符)
        </label>
        <Input
          name="slug"
          value={formData.slug}
          onChange={handleInputChange}
          required
          placeholder="例如：currency-exchange"
          pattern="[a-z0-9-]+"
          title="只能包含小写字母、数字和连字符"
        />
        <p className="text-xs text-neutral-600 mt-1">
          将用于URL: /services/{formData.slug || 'slug'}
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-900 mb-2">
          描述
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          rows={8}
          className="w-full px-4 py-2 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 resize-none"
          placeholder="详细描述服务内容...&#10;&#10;可以使用多段落，使用换行分隔。"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-900 mb-2">
          状态
        </label>
        <select
          name="status"
          value={formData.status}
          onChange={handleInputChange}
          className="w-full px-4 py-2 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400"
        >
          <option value="draft">草稿</option>
          <option value="published">已发布</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-900 mb-2">
          图片
        </label>

        {image && (
          <div className="relative aspect-video bg-neutral-200 rounded-xl overflow-hidden mb-4 max-w-md">
            <img src={image} alt="服务图片" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={removeImage}
              className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md hover:bg-neutral-100"
            >
              <X size={16} />
            </button>
          </div>
        )}

        <div className="relative">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            id="image-upload"
            disabled={uploading}
          />
          <label
            htmlFor="image-upload"
            className={`flex items-center justify-center gap-2 w-full px-4 py-3 border-2 border-dashed border-neutral-300 rounded-xl cursor-pointer hover:border-primary-400 transition-colors ${
              uploading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <Upload size={20} className="text-neutral-600" />
            <span className="text-sm font-medium text-neutral-700">
              {uploading ? '上传中...' : image ? '更换图片' : '上传图片'}
            </span>
          </label>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="submit" disabled={loading} className="flex-1">
          {loading ? '保存中...' : service ? '更新' : '创建'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          className="flex-1"
        >
          取消
        </Button>
      </div>
    </form>
  )
}

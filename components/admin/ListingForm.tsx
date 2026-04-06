'use client'

import { useState, FormEvent, ChangeEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Listing, PropertyType } from '@/lib/types'
import { supabase } from '@/lib/supabase'
import { Button, Input } from '@/components/ui'
import { X, Upload } from 'lucide-react'

interface ListingFormProps {
  listing?: Listing
}

export function ListingForm({ listing }: ListingFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)

  const [formData, setFormData] = useState({
    title: listing?.title || '',
    property_type: listing?.property_type || 'commercial' as PropertyType,
    price_usd: listing?.price_usd || 0,
    district: listing?.district || '',
    area: listing?.area || 0,
    description: listing?.description || '',
    status: listing?.status || 'draft',
  })

  const [images, setImages] = useState<string[]>(listing?.images || [])

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price_usd' || name === 'area' ? Number(value) : value,
    }))
  }

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)

    const uploadedUrls: string[] = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`
      const filePath = `listings/${fileName}`

      const { data, error } = await supabase.storage
        .from('images')
        .upload(filePath, file)

      if (!error && data) {
        const { data: urlData } = supabase.storage
          .from('images')
          .getPublicUrl(filePath)

        uploadedUrls.push(urlData.publicUrl)
      }
    }

    setImages((prev) => [...prev, ...uploadedUrls])
    setUploading(false)
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const payload = {
      ...formData,
      images,
      updated_at: new Date().toISOString(),
    }

    let error

    if (listing) {
      const { error: updateError } = await supabase
        .from('listings')
        .update(payload)
        .eq('id', listing.id)
      error = updateError
    } else {
      const { error: insertError } = await supabase
        .from('listings')
        .insert([{ ...payload, created_at: new Date().toISOString() }])
      error = insertError
    }

    setLoading(false)

    if (!error) {
      router.push('/admin/listings')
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
          placeholder="例如：市中心豪华办公室"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">
            类型 *
          </label>
          <select
            name="property_type"
            value={formData.property_type}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400"
            required
          >
            <option value="commercial">商业</option>
            <option value="residential">住宅</option>
            <option value="land">土地</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">
            价格 (USD) *
          </label>
          <Input
            type="number"
            name="price_usd"
            value={formData.price_usd}
            onChange={handleInputChange}
            required
            min="0"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">
            地区
          </label>
          <Input
            name="district"
            value={formData.district}
            onChange={handleInputChange}
            placeholder="例如：阿拉木图市中心"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">
            面积 (m²)
          </label>
          <Input
            type="number"
            name="area"
            value={formData.area}
            onChange={handleInputChange}
            min="0"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-900 mb-2">
          描述
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          rows={4}
          className="w-full px-4 py-2 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 resize-none"
          placeholder="详细描述房产特点..."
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

        {images.length > 0 && (
          <div className="grid grid-cols-4 gap-3 mb-4">
            {images.map((url, index) => (
              <div key={index} className="relative aspect-square bg-neutral-200 rounded-xl overflow-hidden">
                <img src={url} alt={`图片 ${index + 1}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md hover:bg-neutral-100"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="relative">
          <input
            type="file"
            accept="image/*"
            multiple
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
              {uploading ? '上传中...' : '上传图片'}
            </span>
          </label>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="submit" disabled={loading} className="flex-1">
          {loading ? '保存中...' : listing ? '更新' : '创建'}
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

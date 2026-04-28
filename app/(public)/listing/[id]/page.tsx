'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { getListingById } from '@/lib/api/listings'
import { LeadForm } from '@/components/LeadForm'
import { PageHeader } from '@/components/PageHeader'
import { Button } from '@/components/ui'
import type { Listing } from '@/lib/types'

export default function ListingDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [listing, setListing] = useState<Listing | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFormOpen, setIsFormOpen] = useState(false)

  useEffect(() => {
    async function fetchListing() {
      if (!params.id || typeof params.id !== 'string') return

      const data = await getListingById(params.id)

      if (!data) {
        router.push('/')
        return
      }

      setListing(data)
      setLoading(false)
    }

    fetchListing()
  }, [params.id, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-neutral-600">加载中...</p>
      </div>
    )
  }

  if (!listing) {
    return null
  }

  const priceFormatted = new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(listing.price_usd)

  const propertyTypeLabels = {
    commercial: '商业地产',
    residential: '住宅',
    land: '土地',
  }

  return (
    <main className="min-h-screen bg-neutral-100">
      <PageHeader title="房源详情" showBackButton />

      <div className="max-w-4xl mx-auto px-4 py-6 pb-44 pt-20">
        {listing.images.length > 0 ? (
          <div className="relative">
            <div className="aspect-[16/9] bg-neutral-300 rounded-2xl overflow-hidden">
              <img
                src={listing.images[currentImageIndex]}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
            </div>

            {listing.images.length > 1 && (
              <div className="flex gap-2 mt-3 overflow-x-auto">
                {listing.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      currentImageIndex === index
                        ? 'border-primary-400'
                        : 'border-transparent'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${listing.title} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="aspect-[16/9] bg-neutral-300 rounded-2xl" />
        )}

        <div className="mt-6 space-y-4">
          <div>
            <span className="inline-block bg-primary-100 text-primary-500 text-sm font-medium px-3 py-1 rounded-full">
              {propertyTypeLabels[listing.property_type]}
            </span>
          </div>

          <h1 className="text-3xl font-semibold text-neutral-900">
            {listing.title}
          </h1>

          <div className="text-2xl font-bold text-primary-400">
            {priceFormatted}
          </div>

          <div className="grid grid-cols-2 gap-4 p-4 bg-white rounded-xl">
            {listing.district && (
              <div>
                <p className="text-sm text-neutral-600">区域</p>
                <p className="font-medium text-neutral-900">{listing.district}</p>
              </div>
            )}
            {listing.area && (
              <div>
                <p className="text-sm text-neutral-600">面积</p>
                <p className="font-medium text-neutral-900">{listing.area}㎡</p>
              </div>
            )}
            <div>
              <p className="text-sm text-neutral-600">类型</p>
              <p className="font-medium text-neutral-900">租赁</p>
            </div>
          </div>

          {listing.description && (
            <div className="bg-white rounded-xl p-4">
              <h2 className="text-lg font-semibold text-neutral-900 mb-3">
                详细信息
              </h2>
              <p className="text-neutral-700 whitespace-pre-line">
                {listing.description}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-neutral-300 p-4 z-40">
        <div className="max-w-4xl mx-auto">
          <Button
            onClick={() => setIsFormOpen(true)}
            size="lg"
            className="w-full"
          >
            提交申请
          </Button>
        </div>
      </div>

      <LeadForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        type="listing"
        sourceId={listing.id}
        sourceName={listing.title}
      />
    </main>
  )
}

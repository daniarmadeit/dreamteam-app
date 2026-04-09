'use client'

import { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import { PageHeader } from '@/components/PageHeader'
import { BottomNav } from '@/components/BottomNav'
import { ListingCard } from '@/components/listings'
import { getPublishedListings } from '@/lib/api/listings'
import type { Listing, PropertyType } from '@/lib/types'

export default function CategoryPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const type = params.type as PropertyType
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)

  const getTitleByType = (type: PropertyType) => {
    const titles: Record<PropertyType, string> = {
      commercial: '商业租赁',
      residential: '住宅租赁',
      land: '土地出租',
    }
    return titles[type] || '房源列表'
  }

  useEffect(() => {
    async function fetchListings() {
      setLoading(true)
      let data = await getPublishedListings(type)

      // Применяем фильтры
      const priceFrom = searchParams.get('priceFrom')
      const priceTo = searchParams.get('priceTo')
      const areaFrom = searchParams.get('areaFrom')
      const areaTo = searchParams.get('areaTo')
      const district = searchParams.get('district')

      if (priceFrom) {
        data = data.filter(listing => listing.price_usd >= Number(priceFrom))
      }
      if (priceTo) {
        data = data.filter(listing => listing.price_usd <= Number(priceTo))
      }
      if (areaFrom && listing.area) {
        data = data.filter(listing => listing.area && listing.area >= Number(areaFrom))
      }
      if (areaTo && listing.area) {
        data = data.filter(listing => listing.area && listing.area <= Number(areaTo))
      }
      if (district) {
        data = data.filter(listing =>
          listing.district?.toLowerCase().includes(district.toLowerCase())
        )
      }

      setListings(data)
      setLoading(false)
    }

    fetchListings()
  }, [type, searchParams])

  return (
    <>
      <PageHeader title={getTitleByType(type)} showBackButton />

      <main className="min-h-screen bg-neutral-100 pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {loading ? (
            <div className="text-center text-neutral-600 py-8">
              加载中...
            </div>
          ) : listings.length === 0 ? (
            <div className="text-center text-neutral-600 py-8">
              暂无房源
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-3 gap-y-4">
              {listings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </main>

      <BottomNav />
    </>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Header } from '@/components/Header'
import { SearchBar } from '@/components/SearchBar'
import { CategoryGrid } from '@/components/CategoryGrid'
import { ServicesGrid } from '@/components/ServicesGrid'
import { Footer } from '@/components/Footer'
import { ListingCard } from '@/components/listings'
import { getPublishedListings } from '@/lib/api/listings'
import type { Listing, PropertyType } from '@/lib/types'

export default function HomePage() {
  const searchParams = useSearchParams()
  const typeParam = searchParams.get('type') as PropertyType | null

  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchListings() {
      setLoading(true)
      const data = await getPublishedListings(typeParam || undefined)
      setListings(data)
      setLoading(false)
    }

    fetchListings()
  }, [typeParam])

  return (
    <>
      <Header />

      <main className="min-h-screen bg-neutral-100 pt-16">
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
          {/* Поиск */}
          <section>
            <SearchBar />
          </section>

          {/* Категории недвижимости */}
          <section>
            <CategoryGrid />
          </section>

          {/* Сервисы */}
          <section>
            <ServicesGrid />
          </section>

          {/* Популярное */}
          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-4 mt-6">
              热门
            </h2>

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
          </section>
        </div>
      </main>

      <Footer />
    </>
  )
}

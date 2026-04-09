'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { Header } from '@/components/Header'
import { SearchBar } from '@/components/SearchBar'
import { Banner } from '@/components/Banner'
import { CategoryGrid } from '@/components/CategoryGrid'
import { Footer } from '@/components/Footer'
import { BottomNav } from '@/components/BottomNav'
import { ListingCard } from '@/components/listings'
import { getPublishedListings } from '@/lib/api/listings'
import type { Listing, PropertyType } from '@/lib/types'

export default function HomePage() {
  const [loading, setLoading] = useState(true)

  const [commercialListings, setCommercialListings] = useState<Listing[]>([])
  const [residentialListings, setResidentialListings] = useState<Listing[]>([])
  const [landListings, setLandListings] = useState<Listing[]>([])

  useEffect(() => {
    async function fetchListings() {
      setLoading(true)
      const commercial = await getPublishedListings('commercial')
      const residential = await getPublishedListings('residential')
      const land = await getPublishedListings('land')

      setCommercialListings(commercial.slice(0, 5))
      setResidentialListings(residential.slice(0, 5))
      setLandListings(land.slice(0, 5))
      setLoading(false)
    }

    fetchListings()
  }, [])

  return (
    <>
      <Header />

      <main className="min-h-screen bg-neutral-100 pt-16">
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
          {/* Поиск */}
          <section>
            <SearchBar />
          </section>

          {/* Баннер */}
          <section>
            <Banner />
          </section>

          {/* Категории недвижимости */}
          <section>
            <CategoryGrid />
          </section>

          {loading ? (
            <div className="text-center text-neutral-600 py-8">
              加载中...
            </div>
          ) : (
            <>
              {/* Commercial */}
              {commercialListings.length > 0 && (
                <section className="mt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-neutral-900">商业租赁</h2>
                    <Link href="/category/commercial/filters">
                      <button className="flex items-center gap-1 text-sm font-medium text-primary-400">
                        查看全部
                        <ChevronRight size={16} />
                      </button>
                    </Link>
                  </div>
                  <div className="overflow-x-auto -mx-4">
                    <div className="flex gap-3 pb-2 pl-4">
                      {commercialListings.map((listing) => (
                        <div key={listing.id} className="w-36 flex-shrink-0">
                          <ListingCard listing={listing} compact />
                        </div>
                      ))}
                      <div className="pr-4" />
                    </div>
                  </div>
                </section>
              )}

              {/* Residential */}
              {residentialListings.length > 0 && (
                <section className="mt-8">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-neutral-900">住宅租赁</h2>
                    <Link href="/category/residential/filters">
                      <button className="flex items-center gap-1 text-sm font-medium text-primary-400">
                        查看全部
                        <ChevronRight size={16} />
                      </button>
                    </Link>
                  </div>
                  <div className="overflow-x-auto -mx-4">
                    <div className="flex gap-3 pb-2 pl-4">
                      {residentialListings.map((listing) => (
                        <div key={listing.id} className="w-36 flex-shrink-0">
                          <ListingCard listing={listing} compact />
                        </div>
                      ))}
                      <div className="pr-4" />
                    </div>
                  </div>
                </section>
              )}

              {/* Land */}
              {landListings.length > 0 && (
                <section className="mt-8 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-neutral-900">土地出租</h2>
                    <Link href="/category/land/filters">
                      <button className="flex items-center gap-1 text-sm font-medium text-primary-400">
                        查看全部
                        <ChevronRight size={16} />
                      </button>
                    </Link>
                  </div>
                  <div className="overflow-x-auto -mx-4">
                    <div className="flex gap-3 pb-2 pl-4">
                      {landListings.map((listing) => (
                        <div key={listing.id} className="w-36 flex-shrink-0">
                          <ListingCard listing={listing} compact />
                        </div>
                      ))}
                      <div className="pr-4" />
                    </div>
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </main>

      <div className="pb-16">
        <Footer />
      </div>
      <BottomNav />
    </>
  )
}

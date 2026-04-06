import Link from 'next/link'
import { Card } from '@/components/ui'
import type { Listing } from '@/lib/types'

interface ListingCardProps {
  listing: Listing
}

export function ListingCard({ listing }: ListingCardProps) {
  const mainImage = listing.images[0] || '/placeholder.jpg'
  const priceInCNY = Math.round(listing.price_usd * 7.2)
  const priceFormatted = `¥${priceInCNY.toLocaleString('zh-CN')}`

  return (
    <Link href={`/listing/${listing.id}`}>
      <div className="cursor-pointer hover:opacity-90 transition-opacity">
        <div className="aspect-square bg-neutral-300 rounded-xl overflow-hidden mb-2">
          {mainImage && (
            <img
              src={mainImage}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        <div className="space-y-1">
          <h3 className="text-sm font-medium text-neutral-900 line-clamp-2 leading-tight">
            {listing.title}
          </h3>

          <div className="text-base font-semibold text-neutral-900">
            {priceFormatted}
          </div>
        </div>
      </div>
    </Link>
  )
}

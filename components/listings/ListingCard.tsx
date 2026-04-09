import Link from 'next/link'
import { Card } from '@/components/ui'
import type { Listing } from '@/lib/types'

interface ListingCardProps {
  listing: Listing
  compact?: boolean
}

export function ListingCard({ listing, compact = false }: ListingCardProps) {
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
          <h3 className={`font-medium text-neutral-900 line-clamp-2 leading-tight ${compact ? 'text-xs' : 'text-sm'}`}>
            {listing.title}
          </h3>

          <div className={`font-semibold text-neutral-900 ${compact ? 'text-sm' : 'text-base'}`}>
            {priceFormatted}
          </div>
        </div>
      </div>
    </Link>
  )
}

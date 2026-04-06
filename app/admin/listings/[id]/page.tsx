'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Listing } from '@/lib/types'
import { supabase } from '@/lib/supabase'
import { ListingForm } from '@/components/admin/ListingForm'

export default function EditListingPage() {
  const params = useParams()
  const [listing, setListing] = useState<Listing | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchListing()
  }, [])

  const fetchListing = async () => {
    const { data, error } = await supabase
      .from('listings')
      .select('*')
      .eq('id', params.id)
      .single()

    if (!error && data) {
      setListing(data)
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-neutral-600">加载中...</p>
      </div>
    )
  }

  if (!listing) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-neutral-600">房源未找到</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold text-neutral-900 mb-6">编辑房源</h2>
      <div className="bg-white rounded-xl p-6">
        <ListingForm listing={listing} />
      </div>
    </div>
  )
}

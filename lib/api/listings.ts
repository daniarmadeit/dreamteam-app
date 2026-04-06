import { supabase } from '@/lib/supabase'
import type { Listing, PropertyType } from '@/lib/types'

export async function getPublishedListings(propertyType?: PropertyType): Promise<Listing[]> {
  let query = supabase
    .from('listings')
    .select('*')
    .eq('status', 'published')
    .order('created_at', { ascending: false })

  if (propertyType) {
    query = query.eq('property_type', propertyType)
  }

  const { data, error } = await query

  if (error) {
    console.error('Error fetching listings:', error)
    return []
  }

  return data || []
}

export async function getListingById(id: string): Promise<Listing | null> {
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .eq('id', id)
    .eq('status', 'published')
    .single()

  if (error) {
    console.error('Error fetching listing:', error)
    return null
  }

  return data
}

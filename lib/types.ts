export type PropertyType = 'commercial' | 'residential' | 'land'
export type DealType = 'rent'
export type Status = 'draft' | 'published'

export interface Listing {
  id: string
  title: string
  property_type: PropertyType
  deal_type: DealType
  price_usd: number
  district: string | null
  area: number | null
  description: string | null
  images: string[]
  status: Status
  created_at: string
  updated_at: string
}

export interface Service {
  id: string
  title: string
  slug: string
  description: string | null
  image: string | null
  status: Status
  created_at: string
  updated_at: string
}

export interface Lead {
  id: string
  type: 'listing' | 'service'
  source_id: string
  source_name: string
  wechat: string
  name: string | null
  phone: string | null
  comment: string | null
  created_at: string
}

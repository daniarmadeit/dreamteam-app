'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { PageHeader } from '@/components/PageHeader'
import { Button, Input } from '@/components/ui'
import type { PropertyType } from '@/lib/types'

export default function FiltersPage() {
  const params = useParams()
  const router = useRouter()
  const type = params.type as PropertyType

  const [priceFrom, setPriceFrom] = useState('')
  const [priceTo, setPriceTo] = useState('')
  const [areaFrom, setAreaFrom] = useState('')
  const [areaTo, setAreaTo] = useState('')
  const [district, setDistrict] = useState('')

  const handleShowResults = () => {
    const query = new URLSearchParams()
    if (priceFrom) query.set('priceFrom', priceFrom)
    if (priceTo) query.set('priceTo', priceTo)
    if (areaFrom) query.set('areaFrom', areaFrom)
    if (areaTo) query.set('areaTo', areaTo)
    if (district) query.set('district', district)

    router.push(`/category/${type}?${query.toString()}`)
  }

  return (
    <>
      <PageHeader title="筛选" showBackButton />

      <main className="min-h-screen bg-neutral-100 pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
          {/* Цена */}
          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-3">
              价格 (USD)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="number"
                placeholder="最低价"
                value={priceFrom}
                onChange={(e) => setPriceFrom(e.target.value)}
              />
              <Input
                type="number"
                placeholder="最高价"
                value={priceTo}
                onChange={(e) => setPriceTo(e.target.value)}
              />
            </div>
          </div>

          {/* Площадь */}
          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-3">
              面积 (m²)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="number"
                placeholder="最小面积"
                value={areaFrom}
                onChange={(e) => setAreaFrom(e.target.value)}
              />
              <Input
                type="number"
                placeholder="最大面积"
                value={areaTo}
                onChange={(e) => setAreaTo(e.target.value)}
              />
            </div>
          </div>

          {/* Район */}
          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-3">
              地区
            </label>
            <Input
              type="text"
              placeholder="输入地区"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
            />
          </div>
        </div>
      </main>

      {/* Кнопка показать */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-300 p-4">
        <div className="max-w-7xl mx-auto">
          <Button onClick={handleShowResults} size="lg" className="w-full">
            显示结果
          </Button>
        </div>
      </div>
    </>
  )
}

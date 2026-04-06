'use client'

import type { PropertyType } from '@/lib/types'

interface PropertyTypeFilterProps {
  selected: PropertyType | null
  onChange: (type: PropertyType | null) => void
}

const PROPERTY_TYPES = [
  { value: null, label: '全部' },
  { value: 'commercial' as PropertyType, label: '商业地产' },
  { value: 'residential' as PropertyType, label: '住宅' },
  { value: 'land' as PropertyType, label: '土地' },
]

export function PropertyTypeFilter({ selected, onChange }: PropertyTypeFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {PROPERTY_TYPES.map((type) => (
        <button
          key={type.label}
          onClick={() => onChange(type.value)}
          className={`
            px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors
            ${
              selected === type.value
                ? 'bg-primary-400 text-white'
                : 'bg-neutral-200 text-neutral-700 hover:bg-neutral-300'
            }
          `}
        >
          {type.label}
        </button>
      ))}
    </div>
  )
}

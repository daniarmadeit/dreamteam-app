'use client'

import Link from 'next/link'

interface CategoryItemProps {
  href: string
  image: string
  label: string
}

function CategoryItem({ href, image, label }: CategoryItemProps) {
  return (
    <Link href={href}>
      <div className="flex items-center gap-2 px-3 py-1.5 bg-neutral-200 rounded-xl cursor-pointer hover:bg-neutral-300 transition-colors">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
          <img src={image} alt={label} className="w-full h-full object-cover" />
        </div>
        <p className="text-xs font-medium text-neutral-900 whitespace-nowrap">
          {label}
        </p>
      </div>
    </Link>
  )
}

export function CategoryGrid() {
  const categories = [
    {
      href: '/?type=commercial',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100',
      label: 'Commercial',
    },
    {
      href: '/?type=residential',
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=100',
      label: 'Residential',
    },
    {
      href: '/?type=land',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=100',
      label: 'Land',
    },
  ]

  return (
    <div className="overflow-x-auto -mx-4">
      <div className="flex gap-4 pb-2 pl-4 pr-4">
        {categories.map((category) => (
          <CategoryItem key={category.label} {...category} />
        ))}
        <div className="w-px flex-shrink-0" />
      </div>
    </div>
  )
}

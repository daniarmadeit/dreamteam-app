'use client'

import { Search } from 'lucide-react'

export function SearchBar() {
  return (
    <div className="relative">
      <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
      <input
        type="text"
        placeholder="Search Property..."
        className="w-full pl-12 pr-4 py-3 bg-white border border-neutral-300 rounded-xl text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-400"
      />
    </div>
  )
}

'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [language, setLanguage] = useState('中文')

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang)
    setIsOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-neutral-300 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-neutral-900">房地产目录</h1>

        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-1 text-sm text-primary-400 hover:text-primary-500 transition-colors"
          >
            {language}
            <ChevronDown
              className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-32 bg-white border border-neutral-300 rounded-lg shadow-sm overflow-hidden">
              <button
                onClick={() => handleLanguageChange('中文')}
                className="w-full px-4 py-2 text-left text-sm hover:bg-neutral-100 transition-colors"
              >
                中文
              </button>
              <button
                onClick={() => handleLanguageChange('Рус')}
                className="w-full px-4 py-2 text-left text-sm hover:bg-neutral-100 transition-colors"
              >
                Рус
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

'use client'

import { useState, useEffect } from 'react'

export function Banner() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const banners = [
    { src: '/banner_1.jpg', alt: '选择您的理想房产' },
    { src: '/banner_2.jpg', alt: '为中国投资者提供全方位服务' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length)
    }, 7000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full aspect-[21/9] bg-neutral-200 rounded-xl overflow-hidden relative">
      {banners.map((banner, index) => (
        <img
          key={index}
          src={banner.src}
          alt={banner.alt}
          className={`w-full h-full object-cover absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  )
}

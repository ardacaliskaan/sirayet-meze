'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

const galleryImages = [
  { id: 1, src: '/images/gallery/gallery1.jpeg', alt: 'Şube Görüntüsü 1' },
  { id: 2, src: '/images/gallery/gallery2.jpeg', alt: 'Şube Görüntüsü 2' },
  { id: 3, src: '/images/gallery/gallery3.jpeg', alt: 'Şube Görüntüsü 3' }
]

const GallerySlider = () => {
  const sliderRef = useRef(null)

  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return

    let animationId
    let position = 0
    const speed = 0.5 // pixels per frame

    const animate = () => {
      position += speed
      if (position >= slider.scrollWidth / 2) {
        position = 0
      }
      slider.scrollLeft = position
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [])

  // Duplicate images for infinite scroll effect
  const duplicatedImages = [...galleryImages, ...galleryImages]

  return (
    <section className="py-16 bg-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-white section-title">
          Şubelerimizden Görüntüler
        </h2>
        <p className="text-gray-400 text-center mt-6 max-w-2xl mx-auto">
          Karabük ve Safranbolu şubelerimizden kareler
        </p>
      </div>

      <div
        ref={sliderRef}
        className="flex gap-4 overflow-hidden"
        style={{ scrollBehavior: 'auto' }}
      >
        {duplicatedImages.map((image, index) => (
          <div
            key={`${image.id}-${index}`}
            className="flex-shrink-0 w-72 md:w-80 h-48 md:h-56 relative rounded-xl overflow-hidden"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
          </div>
        ))}
      </div>
    </section>
  )
}

export default GallerySlider

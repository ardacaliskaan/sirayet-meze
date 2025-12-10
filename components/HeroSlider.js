'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

const slides = [
  {
    id: 1,
    image: '/images/slider/slide1.jpeg',
    alt: 'Taze Mezeler'
  },
  {
    id: 2,
    image: '/images/slider/slide2.jpeg',
    alt: 'Şarküteri Ürünleri'
  }
]

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // 5 saniyede bir değişim

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            className="object-cover"
            priority={index === 0}
          />
          {/* Overlay */}
          <div className="hero-overlay absolute inset-0" />
        </div>
      ))}

      {/* Content */}
      <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-4 animate-fadeIn">
          <span className="gradient-text">Geleneksel</span> Lezzetler
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-8 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
          Taze mezeler ve kaliteli şarküteri ürünleriyle sofralarınıza lezzet katıyoruz
        </p>
        <div className="flex flex-col sm:flex-row gap-4 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
          <a
            href="/mezelerimiz"
            className="cta-button bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-medium transition-all duration-300"
          >
            Mezelerimizi Keşfet
          </a>
          <a
            href="/iletisim"
            className="cta-button border-2 border-white text-white hover:bg-white hover:text-dark px-8 py-3 rounded-full font-medium transition-all duration-300"
          >
            Bize Ulaşın
          </a>
        </div>
      </div>

      {/* Sirayet Meze Yazısı - Sağ Alt */}
      <div className="absolute bottom-8 right-8 z-20">
        <p className="font-display italic text-2xl md:text-3xl text-white opacity-80">
          sirayet meze
        </p>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-primary w-8'
                : 'bg-white/50 hover:bg-white'
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroSlider

'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, ChevronDown, Phone } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [urunlerOpen, setUrunlerOpen] = useState(false)
  const [subelerOpen, setSubelerOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'navbar-glass shadow-lg py-2' : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo - BÜYÜTÜLDÜ */}
          <Link href="/" className="flex-shrink-0">
            <div className={`relative transition-all duration-300 ${
              scrolled 
                ? 'w-44 h-16 sm:w-52 sm:h-20' 
                : 'w-48 h-16 sm:w-56 sm:h-20'
            }`}>
              <Image
                src="/images/logo.jpg"
                alt="Sirayet Meze Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* Ürünlerimiz Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setUrunlerOpen(true)}
              onMouseLeave={() => setUrunlerOpen(false)}
            >
              <button className="flex items-center text-white hover:text-primary transition-colors font-medium">
                Ürünlerimiz
                <ChevronDown className={`ml-1 w-4 h-4 transition-transform ${urunlerOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`absolute top-full left-0 mt-2 w-56 bg-dark-light rounded-lg shadow-xl overflow-hidden transition-all duration-300 ${
                urunlerOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
              }`}>
                <Link 
                  href="/mezelerimiz" 
                  className="block px-4 py-3 hover:bg-dark-lighter hover:text-primary transition-colors border-b border-dark-lighter"
                >
                  🥗 Mezelerimiz
                </Link>
                <Link 
                  href="/sarkuteri" 
                  className="block px-4 py-3 hover:bg-dark-lighter hover:text-primary transition-colors"
                >
                  🧀 Şarküteri Ürünlerimiz
                </Link>
              </div>
            </div>

            {/* Şubelerimiz Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setSubelerOpen(true)}
              onMouseLeave={() => setSubelerOpen(false)}
            >
              <button className="flex items-center text-white hover:text-primary transition-colors font-medium">
                Şubelerimiz
                <ChevronDown className={`ml-1 w-4 h-4 transition-transform ${subelerOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`absolute top-full left-0 mt-2 w-56 bg-dark-light rounded-lg shadow-xl overflow-hidden transition-all duration-300 ${
                subelerOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
              }`}>
                <Link 
                  href="/karabuk-sube" 
                  className="block px-4 py-3 hover:bg-dark-lighter hover:text-primary transition-colors border-b border-dark-lighter"
                >
                  📍 Karabük Şubemiz
                </Link>
                <Link 
                  href="/safranbolu-sube" 
                  className="block px-4 py-3 hover:bg-dark-lighter hover:text-primary transition-colors"
                >
                  📍 Safranbolu Şubemiz
                </Link>
              </div>
            </div>

            <Link href="/hakkimizda" className="text-white hover:text-primary transition-colors font-medium">
              Hakkımızda
            </Link>

            <Link href="/iletisim" className="text-white hover:text-primary transition-colors font-medium">
              İletişim
            </Link>

            {/* WhatsApp Button */}
            <a 
              href="https://wa.me/905304840668" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full transition-all duration-300 font-medium"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden text-white p-2 hover:bg-dark-light rounded-lg transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
        isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-dark-light px-4 py-6 space-y-4">
          {/* Ürünlerimiz */}
          <div>
            <button 
              onClick={() => setUrunlerOpen(!urunlerOpen)}
              className="flex items-center justify-between w-full text-white font-medium py-2"
            >
              Ürünlerimiz
              <ChevronDown className={`w-4 h-4 transition-transform ${urunlerOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`pl-4 space-y-2 overflow-hidden transition-all duration-300 ${
              urunlerOpen ? 'max-h-40 mt-2' : 'max-h-0'
            }`}>
              <Link 
                href="/mezelerimiz" 
                onClick={() => setIsOpen(false)}
                className="block py-2 text-gray-300 hover:text-primary transition-colors"
              >
                🥗 Mezelerimiz
              </Link>
              <Link 
                href="/sarkuteri" 
                onClick={() => setIsOpen(false)}
                className="block py-2 text-gray-300 hover:text-primary transition-colors"
              >
                🧀 Şarküteri Ürünlerimiz
              </Link>
            </div>
          </div>

          {/* Şubelerimiz */}
          <div>
            <button 
              onClick={() => setSubelerOpen(!subelerOpen)}
              className="flex items-center justify-between w-full text-white font-medium py-2"
            >
              Şubelerimiz
              <ChevronDown className={`w-4 h-4 transition-transform ${subelerOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`pl-4 space-y-2 overflow-hidden transition-all duration-300 ${
              subelerOpen ? 'max-h-40 mt-2' : 'max-h-0'
            }`}>
              <Link 
                href="/karabuk-sube" 
                onClick={() => setIsOpen(false)}
                className="block py-2 text-gray-300 hover:text-primary transition-colors"
              >
                📍 Karabük Şubemiz
              </Link>
              <Link 
                href="/safranbolu-sube" 
                onClick={() => setIsOpen(false)}
                className="block py-2 text-gray-300 hover:text-primary transition-colors"
              >
                📍 Safranbolu Şubemiz
              </Link>
            </div>
          </div>

          <Link 
            href="/hakkimizda" 
            onClick={() => setIsOpen(false)}
            className="block text-white font-medium py-2 hover:text-primary transition-colors"
          >
            Hakkımızda
          </Link>

          <Link 
            href="/iletisim" 
            onClick={() => setIsOpen(false)}
            className="block text-white font-medium py-2 hover:text-primary transition-colors"
          >
            İletişim
          </Link>

          {/* WhatsApp Button Mobile */}
          <a 
            href="https://wa.me/905304840668" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg transition-all duration-300 font-medium mt-4"
          >
            <Phone className="w-5 h-5" />
            WhatsApp Hattı
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
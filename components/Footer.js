import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-light border-t border-dark-lighter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Açıklama */}
          <div className="space-y-4">
            <div className="relative w-36 h-12">
              <Image
                src="/images/logo.jpg"
                alt="Sirayet Meze Logo"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Geleneksel lezzetlerin adresi Sirayet Meze & Şarküteri. 
              Taze mezeler ve kaliteli şarküteri ürünleriyle hizmetinizdeyiz.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com/sirayetmeze" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark-lighter rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://facebook.com/sirayetmeze" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark-lighter rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Hızlı Linkler */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Hızlı Linkler</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/mezelerimiz" className="text-gray-400 hover:text-primary transition-colors">
                  Mezelerimiz
                </Link>
              </li>
              <li>
                <Link href="/sarkuteri" className="text-gray-400 hover:text-primary transition-colors">
                  Şarküteri Ürünleri
                </Link>
              </li>
              <li>
                <Link href="/subelerimiz" className="text-gray-400 hover:text-primary transition-colors">
                  Şubelerimiz
                </Link>
              </li>
              <li>
                <Link href="/hakkimizda" className="text-gray-400 hover:text-primary transition-colors">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="text-gray-400 hover:text-primary transition-colors">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">İletişim</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">Karabük Merkez & Safranbolu</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+905304840668" className="text-sm hover:text-primary transition-colors">
                  +90 530 484 06 68
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:info@sirayetmeze.com" className="text-sm hover:text-primary transition-colors">
                  info@sirayetmeze.com
                </a>
              </li>
            </ul>
          </div>

          {/* Çalışma Saatleri */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Çalışma Saatleri</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400">
                <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-white">Pazartesi - Cumartesi</p>
                  <p>09:00 - 21:00</p>
                </div>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-white">Pazar</p>
                  <p>10:00 - 20:00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Alt Kısım */}
        <div className="border-t border-dark-lighter mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} Sirayet Meze & Şarküteri. Tüm hakları saklıdır.
            </p>
            <p className="text-gray-500 text-sm">
              Sevgiyle hazırlandı ❤️
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

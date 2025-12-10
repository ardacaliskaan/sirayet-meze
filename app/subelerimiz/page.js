import Link from 'next/link'
import Image from 'next/image'
import CTA from '@/components/CTA'
import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Şubelerimiz | Sirayet Meze & Şarküteri',
  description: 'Sirayet Meze - Karabük ve Safranbolu şubelerimizle hizmetinizdeyiz.',
}

const subeler = [
  {
    id: 1,
    name: 'Karabük Şubemiz',
    slug: 'karabuk-sube',
    image: '/images/subeler/karabuk.jpg',
    address: 'Merkez Mahallesi, Ana Cadde No: 123, Karabük Merkez',
    phone: '+90 530 484 06 68',
    hours: 'Pazartesi - Cumartesi: 09:00 - 21:00',
    description: 'Karabük merkezde yer alan şubemizde taze mezeler ve kaliteli şarküteri ürünleri sizleri bekliyor.'
  },
  {
    id: 2,
    name: 'Safranbolu Şubemiz',
    slug: 'safranbolu-sube',
    image: '/images/subeler/safranbolu.jpg',
    address: 'Çarşı Mahallesi, Tarihi Çarşı İçi No: 45, Safranbolu',
    phone: '+90 530 484 06 68',
    hours: 'Pazartesi - Cumartesi: 09:00 - 21:00',
    description: 'UNESCO Dünya Mirası listesindeki tarihi Safranbolu çarşısında yer alan şubemiz.'
  }
]

export default function SubelerimizPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-dark-light to-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            <span className="gradient-text">Şubelerimiz</span>
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Karabük ve Safranbolu'da iki şubemizle hizmetinizdeyiz. 
            Size en yakın şubemizi ziyaret edin ve geleneksel lezzetlerimizle tanışın.
          </p>
        </div>
      </section>

      {/* Şubeler Grid */}
      <section className="py-16 bg-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {subeler.map((sube) => (
              <div 
                key={sube.id}
                className="bg-dark-light rounded-2xl overflow-hidden group hover:shadow-2xl transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={sube.image}
                    alt={sube.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-light to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold">
                      📍 {sube.name.split(' ')[0]}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-primary transition-colors">
                    {sube.name}
                  </h2>
                  <p className="text-gray-400 mb-4">
                    {sube.description}
                  </p>

                  {/* Info */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3 text-gray-300">
                      <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{sube.address}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                      <a href={`tel:${sube.phone.replace(/\s/g, '')}`} className="text-sm hover:text-primary transition-colors">
                        {sube.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm">{sube.hours}</span>
                    </div>
                  </div>

                  {/* Button */}
                  <Link
                    href={`/${sube.slug}`}
                    className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-full font-medium transition-all duration-300 group/btn"
                  >
                    Detayları Gör
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Harita İpucu */}
      <section className="py-12 bg-dark-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            🗺️ Her şubenin detay sayfasında Google Maps üzerinden konumumuzu görebilir, 
            yol tarifi alabilirsiniz.
          </p>
        </div>
      </section>

      {/* CTA */}
      <CTA variant="contact" />
    </div>
  )
}

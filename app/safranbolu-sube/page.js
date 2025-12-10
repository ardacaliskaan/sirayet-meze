import Image from 'next/image'
import CTA from '@/components/CTA'
import { MapPin, Phone, Clock, Navigation } from 'lucide-react'

export const metadata = {
  title: 'Safranbolu Şubemiz | Sirayet Meze & Şarküteri',
  description: 'Sirayet Meze Safranbolu şubesi - Tarihi çarşı konumumuz, çalışma saatlerimiz ve iletişim bilgilerimiz.',
}

// Google Maps Embed URL - Safranbolu koordinatları (örnek)
// Gerçek koordinatları buraya ekleyeceksiniz
const GOOGLE_MAPS_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48562.92947364886!2d32.69444!3d41.25694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x409d8e7a1c2b3d4e%3A0x5f6e7d8c9b0a1234!2sSafranbolu%20%C3%87ar%C5%9F%C4%B1s%C4%B1!5e0!3m2!1str!2str!4v1699999999999!5m2!1str!2str"

const galeri = [
  { id: 1, src: '/images/subeler/safranbolu-1.jpg', alt: 'Safranbolu Şube İç Mekan' },
  { id: 2, src: '/images/subeler/safranbolu-2.jpg', alt: 'Safranbolu Şube Ürünler' },
  { id: 3, src: '/images/subeler/safranbolu-3.jpg', alt: 'Safranbolu Şube Vitrin' },
  { id: 4, src: '/images/subeler/safranbolu-4.jpg', alt: 'Safranbolu Tarihi Çarşı' },
]

export default function SafranbolSubePage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-dark-light to-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/images/subeler/safranbolu.jpg"
            alt="Safranbolu Şube"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            📍 Tarihi Safranbolu Çarşısı
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            <span className="gradient-text">Safranbolu</span> Şubemiz
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
            UNESCO Dünya Mirası listesindeki tarihi Safranbolu çarşısının kalbinde 
            yer alan şubemizde, geleneksel lezzetlerimizle sizleri bekliyoruz.
          </p>
        </div>
      </section>

      {/* Tarihi Bilgi */}
      <section className="py-12 bg-primary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-300 text-lg">
            🏛️ <span className="text-white font-medium">UNESCO Dünya Mirası</span> listesindeki 
            tarihi Safranbolu'nun eşsiz atmosferinde, geleneksel lezzetlerle tanışın.
          </p>
        </div>
      </section>

      {/* İletişim Bilgileri */}
      <section className="py-16 bg-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Adres */}
            <div className="bg-dark-light rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Adres</h3>
              <p className="text-gray-400">
                Çarşı Mahallesi, Tarihi Çarşı İçi No: 45<br />
                Safranbolu, Karabük 78600
              </p>
            </div>

            {/* Telefon */}
            <div className="bg-dark-light rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <Phone className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Telefon</h3>
              <a href="tel:+905304840668" className="text-gray-400 hover:text-primary transition-colors block">
                +90 530 484 06 68
              </a>
              <a href="tel:+903707654321" className="text-gray-400 hover:text-primary transition-colors block mt-1">
                +90 370 765 43 21
              </a>
            </div>

            {/* Çalışma Saatleri */}
            <div className="bg-dark-light rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <Clock className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Çalışma Saatleri</h3>
              <p className="text-gray-400">
                Pazartesi - Cumartesi: 09:00 - 21:00<br />
                Pazar: 10:00 - 20:00
              </p>
            </div>
          </div>

          {/* Google Maps */}
          <div className="map-container">
            <iframe
              src={GOOGLE_MAPS_EMBED}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Safranbolu Şube Konumu"
              className="w-full"
            />
          </div>

          {/* Yol Tarifi Butonu */}
          <div className="text-center mt-6">
            <a
              href="https://www.google.com/maps/dir//Safranbolu+%C3%87ar%C5%9F%C4%B1s%C4%B1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-medium transition-all duration-300"
            >
              <Navigation className="w-5 h-5" />
              Yol Tarifi Al
            </a>
          </div>
        </div>
      </section>

      {/* Galeri */}
      <section className="py-16 bg-dark-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-center text-white mb-10 section-title">
            Şubemizden Kareler
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galeri.map((foto) => (
              <div 
                key={foto.id} 
                className="relative h-64 rounded-xl overflow-hidden group"
              >
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA 
        variant="custom"
        title="Safranbolu Şubemize Bekleriz"
        description="Tarihi çarşının kalbinde, geleneksel lezzetler için bizi ziyaret edin veya WhatsApp'tan sipariş verin."
        buttonText="WhatsApp ile Sipariş"
        buttonLink="https://wa.me/905304840668"
        showWhatsApp={false}
      />
    </div>
  )
}

import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'

export const metadata = {
  title: 'İletişim | Sirayet Meze & Şarküteri',
  description: 'Sirayet Meze ile iletişime geçin. Adreslerimiz, telefon numaralarımız ve çalışma saatlerimiz.',
}

const iletisimBilgileri = {
  adresler: [
    {
      id: 1,
      sube: 'Karabük Şubesi',
      adres: 'Merkez Mahallesi, Ana Cadde No: 123, Karabük Merkez, 78100',
      telefon: '+90 370 123 45 67'
    },
    {
      id: 2,
      sube: 'Safranbolu Şubesi',
      adres: 'Çarşı Mahallesi, Tarihi Çarşı İçi No: 45, Safranbolu, 78600',
      telefon: '+90 370 765 43 21'
    }
  ],
  telefonlar: [
    { id: 1, numara: '+90 530 484 06 68', aciklama: 'WhatsApp Hattı' },
    { id: 2, numara: '+90 370 123 45 67', aciklama: 'Karabük Şubesi' }
  ],
  whatsapp: '+90 530 484 06 68',
  email: 'info@sirayetmeze.com',
  calisma_saatleri: {
    hafta_ici: 'Pazartesi - Cumartesi: 09:00 - 21:00',
    pazar: 'Pazar: 10:00 - 20:00'
  }
}

export default function IletisimPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-dark-light to-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            Bizimle <span className="gradient-text">İletişime</span> Geçin
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Sorularınız, önerileriniz veya siparişleriniz için bize ulaşın. 
            Size yardımcı olmaktan mutluluk duyarız.
          </p>
        </div>
      </section>

      {/* İletişim Kartları */}
      <section className="py-16 bg-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {/* Telefonlar */}
            <div className="bg-dark-light rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
              <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <Phone className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Telefonlarımız</h3>
              <div className="space-y-3">
                {iletisimBilgileri.telefonlar.map((tel) => (
                  <a 
                    key={tel.id}
                    href={`tel:${tel.numara.replace(/\s/g, '')}`}
                    className="block text-gray-400 hover:text-primary transition-colors"
                  >
                    <span className="font-medium text-white">{tel.numara}</span>
                    <span className="text-sm block">{tel.aciklama}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-dark-light rounded-2xl p-6 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300">
              <div className="w-14 h-14 bg-green-500/20 rounded-xl flex items-center justify-center mb-4">
                <MessageCircle className="w-7 h-7 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">WhatsApp Hattı</h3>
              <p className="text-gray-400 mb-4">
                Hızlı sipariş ve sorularınız için WhatsApp üzerinden bize ulaşabilirsiniz.
              </p>
              <a
                href={`https://wa.me/${iletisimBilgileri.whatsapp.replace(/\s/g, '').replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 w-full justify-center"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp'tan Ulaş
              </a>
            </div>

            {/* E-posta */}
            <div className="bg-dark-light rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
              <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <Mail className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">E-posta</h3>
              <p className="text-gray-400 mb-4">
                Detaylı sorularınız için e-posta gönderebilirsiniz.
              </p>
              <a
                href={`mailto:${iletisimBilgileri.email}`}
                className="text-primary hover:text-primary-light transition-colors font-medium"
              >
                {iletisimBilgileri.email}
              </a>
            </div>

            {/* Çalışma Saatleri */}
            <div className="bg-dark-light rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
              <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <Clock className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Çalışma Saatleri</h3>
              <div className="space-y-2 text-gray-400">
                <p>
                  <span className="text-white font-medium">Pazartesi - Cumartesi</span><br />
                  09:00 - 21:00
                </p>
                <p>
                  <span className="text-white font-medium">Pazar</span><br />
                  10:00 - 20:00
                </p>
              </div>
            </div>
          </div>

          {/* Şube Adresleri */}
          <h2 className="text-3xl font-display font-bold text-center text-white mb-10 section-title">
            Şube Adreslerimiz
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {iletisimBilgileri.adresler.map((sube) => (
              <div 
                key={sube.id}
                className="bg-dark-light rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{sube.sube}</h3>
                    <p className="text-gray-400 mb-3">{sube.adres}</p>
                    <a 
                      href={`tel:${sube.telefon.replace(/\s/g, '')}`}
                      className="inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      {sube.telefon}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Büyük WhatsApp CTA */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MessageCircle className="w-16 h-16 text-white mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Hızlı Sipariş İçin WhatsApp
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            WhatsApp üzerinden kolayca sipariş verebilir, ürünlerimiz hakkında bilgi alabilirsiniz.
          </p>
          <a
            href="https://wa.me/905304840668"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-green-600 hover:bg-gray-100 px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105"
          >
            <MessageCircle className="w-6 h-6" />
            +90 530 484 06 68
          </a>
        </div>
      </section>
    </div>
  )
}

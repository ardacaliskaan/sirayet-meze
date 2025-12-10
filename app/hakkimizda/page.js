import Image from 'next/image'
import { Award, Heart, Users, Leaf } from 'lucide-react'

export const metadata = {
  title: 'Hakkımızda | Sirayet Meze & Şarküteri',
  description: 'Sirayet Meze - Hikayemiz, değerlerimiz ve geleneksel lezzet anlayışımız hakkında bilgi edinin.',
}

const degerlerimiz = [
  {
    icon: Heart,
    title: 'Sevgiyle Hazırlıyoruz',
    description: 'Her bir ürünümüzü sevgiyle, özenle ve geleneksel tariflerimizle hazırlıyoruz.'
  },
  {
    icon: Leaf,
    title: 'Taze & Doğal',
    description: 'Günlük taze malzemeler kullanıyor, doğallıktan ödün vermiyoruz.'
  },
  {
    icon: Users,
    title: 'Aile Mirası',
    description: 'Nesilden nesile aktarılan tarifler ve aile işletmeciliğinin sıcaklığı.'
  },
  {
    icon: Award,
    title: 'Kalite Garantisi',
    description: 'En kaliteli malzemelerle, en yüksek standartlarda üretim yapıyoruz.'
  }
]

export default function HakkimizdaPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-dark-light to-dark overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[url('/images/pattern.png')] bg-repeat opacity-10" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            <span className="gradient-text">Hikayemiz</span>
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Geleneksel lezzetlerin modern yüzü, Sirayet Meze & Şarküteri
          </p>
        </div>
      </section>

      {/* Ana Hikaye */}
      <section className="py-20 bg-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Görsel */}
            <div className="relative">
              <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden">
                <Image
                  src="/images/about/hakkimizda.jpg"
                  alt="Sirayet Meze Hikayesi"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
              </div>
              {/* Dekoratif Element */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/20 rounded-2xl -z-10" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10" />
            </div>

            {/* İçerik */}
            <div className="space-y-6">
              <span className="text-primary font-medium">Biz Kimiz?</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
                Geleneksel Tatların Adresi
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  <span className="text-white font-semibold">Sirayet Meze & Şarküteri</span>, 
                  yılların deneyimi ve geleneksel tariflerin birleşimiyle ortaya çıkan bir lezzet durağıdır. 
                  Karabük ve Safranbolu'daki şubelerimizle bölge halkına hizmet vermekten gurur duyuyoruz.
                </p>
                <p>
                  İsmimiz olan <span className="text-primary font-medium">"Sirayet"</span>, 
                  lezzetin yayılması, ruhunuza işlemesi anlamına gelir. Tıpkı güzel bir meze sofrasının 
                  insanları bir araya getirip, mutluluğun sirayet etmesi gibi...
                </p>
                <p>
                  Amacımız, geleneksel Türk mutfağının en güzel örneklerini sofralarınıza taşımak. 
                  Annelerimizden, ninelerimizden öğrendiğimiz tarifleri, modern hijyen standartlarında 
                  hazırlayarak sizlere sunuyoruz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Misyon & Vizyon */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Misyon */}
            <div className="bg-dark rounded-2xl p-8 border border-dark-lighter">
              <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-4">Misyonumuz</h3>
              <p className="text-gray-300 leading-relaxed">
                Geleneksel Türk meze ve şarküteri kültürünü yaşatmak, taze ve doğal ürünlerle 
                müşterilerimize en iyi lezzet deneyimini sunmak. Her sofrada bir parçamız olarak, 
                insanları bir araya getirmek ve mutluluğa katkıda bulunmak.
              </p>
            </div>

            {/* Vizyon */}
            <div className="bg-dark rounded-2xl p-8 border border-dark-lighter">
              <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-4">Vizyonumuz</h3>
              <p className="text-gray-300 leading-relaxed">
                Karabük ve çevresinde meze ve şarküteri denildiğinde akla ilk gelen marka olmak. 
                Kalite standartlarımızı koruyarak büyümek, daha fazla insana ulaşmak ve 
                geleneksel lezzetleri gelecek nesillere aktarmak.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Değerlerimiz */}
      <section className="py-20 bg-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white section-title">
              Değerlerimiz
            </h2>
            <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
              Bizi biz yapan temel değerlerimiz
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {degerlerimiz.map((deger, index) => (
              <div 
                key={index}
                className="bg-dark-light rounded-2xl p-6 text-center hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/30 transition-colors">
                  <deger.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{deger.title}</h3>
                <p className="text-gray-400 text-sm">{deger.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neden Biz? */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-8">
            Neden Sirayet Meze?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <span className="text-5xl font-bold text-white block mb-2">60+</span>
              <span className="text-white/80">Çeşit Meze</span>
            </div>
            <div className="text-center">
              <span className="text-5xl font-bold text-white block mb-2">2</span>
              <span className="text-white/80">Şube</span>
            </div>
            <div className="text-center">
              <span className="text-5xl font-bold text-white block mb-2">1000+</span>
              <span className="text-white/80">Mutlu Müşteri</span>
            </div>
          </div>

          <p className="text-white/90 text-lg mt-10 max-w-2xl mx-auto">
            Yılların tecrübesiyle, geleneksel tarifleri modern standartlarda sunarak 
            sizlere en iyi meze ve şarküteri deneyimini yaşatmak için buradayız.
          </p>
        </div>
      </section>

      {/* Kapanış */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display italic text-2xl md:text-3xl text-gray-300 leading-relaxed">
            "Lezzet sirayet etsin, sofralar şenlensin..."
          </p>
          <p className="text-primary font-semibold mt-4">— Sirayet Meze Ailesi</p>
        </div>
      </section>
    </div>
  )
}

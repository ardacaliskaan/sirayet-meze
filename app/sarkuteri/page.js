import ProductCard from '@/components/ProductCard'
import CTA from '@/components/CTA'
import SectionTitle from '@/components/SectionTitle'

export const metadata = {
  title: 'Şarküteri Ürünlerimiz | Sirayet Meze & Şarküteri',
  description: 'Sirayet Meze - Kaliteli şarküteri ürünleri, pastırma, sucuk, peynir çeşitleri ve daha fazlası.',
}

// Tüm Şarküteri Ürünleri - 60 civarı ürün (PDF'ten çıkartılacak)
const sarkuteriUrunleri = [
  { id: 1, name: 'Pastırma', description: 'Geleneksel usullerle hazırlanan pastırma', image: '/images/sarkuteri/pastirma.jpg' },
  { id: 2, name: 'Sucuk', description: 'El yapımı, doğal baharatlı sucuk', image: '/images/sarkuteri/sucuk.jpg' },
  { id: 3, name: 'Kaşar Peyniri', description: 'Taze, doğal kaşar peyniri', image: '/images/sarkuteri/kasar.jpg' },
  { id: 4, name: 'Zeytin Çeşitleri', description: 'Ege ve Güney zeytinleri', image: '/images/sarkuteri/zeytin.jpg' },
  { id: 5, name: 'Kavurma', description: 'Geleneksel kavurma lezzeti', image: '/images/sarkuteri/kavurma.jpg' },
  { id: 6, name: 'Salam', description: 'Dana salam çeşitleri', image: '/images/sarkuteri/salam.jpg' },
  { id: 7, name: 'Jambon', description: 'Füme jambon çeşitleri', image: '/images/sarkuteri/jambon.jpg' },
  { id: 8, name: 'Beyaz Peynir', description: 'Tam yağlı beyaz peynir', image: '/images/sarkuteri/beyaz-peynir.jpg' },
  { id: 9, name: 'Tulum Peyniri', description: 'Erzincan tulum peyniri', image: '/images/sarkuteri/tulum.jpg' },
  { id: 10, name: 'Lor Peyniri', description: 'Taze lor peyniri', image: '/images/sarkuteri/lor.jpg' },
  { id: 11, name: 'Çökelek', description: 'Doğal çökelek peyniri', image: '/images/sarkuteri/cokelek.jpg' },
  { id: 12, name: 'İzmir Tulum', description: 'İzmir usulü tulum peyniri', image: '/images/sarkuteri/izmir-tulum.jpg' },
  { id: 13, name: 'Van Otlu Peynir', description: 'Otlu Van peyniri', image: '/images/sarkuteri/van-otlu.jpg' },
  { id: 14, name: 'Mihaliç Peyniri', description: 'Bursa mihaliç peyniri', image: '/images/sarkuteri/mihalic.jpg' },
  { id: 15, name: 'Dil Peyniri', description: 'Taze dil peyniri', image: '/images/sarkuteri/dil.jpg' },
  { id: 16, name: 'Örgü Peyniri', description: 'El yapımı örgü peyniri', image: '/images/sarkuteri/orgu.jpg' },
  { id: 17, name: 'Hellim Peyniri', description: 'Kıbrıs hellim peyniri', image: '/images/sarkuteri/hellim.jpg' },
  { id: 18, name: 'Labne', description: 'Süzme yoğurt labne', image: '/images/sarkuteri/labne.jpg' },
  { id: 19, name: 'Kaymak', description: 'Taze kaymak', image: '/images/sarkuteri/kaymak.jpg' },
  { id: 20, name: 'Tereyağı', description: 'Köy tereyağı', image: '/images/sarkuteri/tereyagi.jpg' },
  { id: 21, name: 'Bal', description: 'Karakovan balı', image: '/images/sarkuteri/bal.jpg' },
  { id: 22, name: 'Pekmez', description: 'Üzüm pekmezi', image: '/images/sarkuteri/pekmez.jpg' },
  { id: 23, name: 'Tahin', description: 'Susam tahin', image: '/images/sarkuteri/tahin.jpg' },
  { id: 24, name: 'Siyah Zeytin', description: 'Gemlik siyah zeytini', image: '/images/sarkuteri/siyah-zeytin.jpg' },
  { id: 25, name: 'Yeşil Zeytin', description: 'Edremit yeşil zeytini', image: '/images/sarkuteri/yesil-zeytin.jpg' },
  { id: 26, name: 'Zeytin Ezmesi', description: 'Siyah zeytin ezmesi', image: '/images/sarkuteri/zeytin-ezmesi.jpg' },
  { id: 27, name: 'Kapya Biber Turşusu', description: 'Ev yapımı turşu', image: '/images/sarkuteri/kapya-tursu.jpg' },
  { id: 28, name: 'Kornişon Turşusu', description: 'Mini kornişon', image: '/images/sarkuteri/kornison.jpg' },
  { id: 29, name: 'Karışık Turşu', description: 'Karışık turşu', image: '/images/sarkuteri/karisik-tursu.jpg' },
  { id: 30, name: 'Biber Turşusu', description: 'Sivri biber turşusu', image: '/images/sarkuteri/biber-tursu.jpg' },
  { id: 31, name: 'Lahana Turşusu', description: 'Beyaz lahana turşusu', image: '/images/sarkuteri/lahana-tursu.jpg' },
  { id: 32, name: 'Kurutulmuş Domates', description: 'Güneşte kurutulmuş domates', image: '/images/sarkuteri/kuru-domates.jpg' },
  { id: 33, name: 'Domates Salçası', description: 'Ev yapımı salça', image: '/images/sarkuteri/salca.jpg' },
  { id: 34, name: 'Biber Salçası', description: 'Tatlı biber salçası', image: '/images/sarkuteri/biber-salca.jpg' },
  { id: 35, name: 'Acı Biber Salçası', description: 'Acı biber salçası', image: '/images/sarkuteri/aci-salca.jpg' },
  { id: 36, name: 'Zeytinyağı', description: 'Sızma zeytinyağı', image: '/images/sarkuteri/zeytinyagi.jpg' },
  { id: 37, name: 'Dana Füme', description: 'Füme dana eti', image: '/images/sarkuteri/dana-fume.jpg' },
  { id: 38, name: 'Hindi Füme', description: 'Füme hindi göğsü', image: '/images/sarkuteri/hindi-fume.jpg' },
  { id: 39, name: 'Tavuk Füme', description: 'Füme tavuk', image: '/images/sarkuteri/tavuk-fume.jpg' },
  { id: 40, name: 'Sosis', description: 'Dana sosis', image: '/images/sarkuteri/sosis.jpg' },
  { id: 41, name: 'Kangal Sucuk', description: 'Kangal usulü sucuk', image: '/images/sarkuteri/kangal-sucuk.jpg' },
  { id: 42, name: 'Parmak Sucuk', description: 'Mini parmak sucuk', image: '/images/sarkuteri/parmak-sucuk.jpg' },
  { id: 43, name: 'Çemensiz Pastırma', description: 'Çemensiz pastırma', image: '/images/sarkuteri/cemensiz-pastirma.jpg' },
  { id: 44, name: 'Kayseri Pastırması', description: 'Kayseri usulü pastırma', image: '/images/sarkuteri/kayseri-pastirma.jpg' },
  { id: 45, name: 'Gravyer', description: 'Gravyer peyniri', image: '/images/sarkuteri/gravyer.jpg' },
  { id: 46, name: 'Gouda', description: 'Gouda peyniri', image: '/images/sarkuteri/gouda.jpg' },
  { id: 47, name: 'Parmesan', description: 'Parmesan peyniri', image: '/images/sarkuteri/parmesan.jpg' },
  { id: 48, name: 'Rokfor', description: 'Rokfor peyniri', image: '/images/sarkuteri/rokfor.jpg' },
  { id: 49, name: 'Burgu Makarna', description: 'İtalyan makarna', image: '/images/sarkuteri/makarna.jpg' },
  { id: 50, name: 'Erişte', description: 'Ev yapımı erişte', image: '/images/sarkuteri/eriste.jpg' },
  { id: 51, name: 'Mantı', description: 'El açması mantı', image: '/images/sarkuteri/manti.jpg' },
  { id: 52, name: 'Tarhana', description: 'Ev yapımı tarhana', image: '/images/sarkuteri/tarhana.jpg' },
  { id: 53, name: 'Bulgur', description: 'Köftelik bulgur', image: '/images/sarkuteri/bulgur.jpg' },
  { id: 54, name: 'Nohut', description: 'Sarı nohut', image: '/images/sarkuteri/nohut.jpg' },
  { id: 55, name: 'Mercimek', description: 'Kırmızı mercimek', image: '/images/sarkuteri/mercimek.jpg' },
  { id: 56, name: 'Kuru Fasulye', description: 'Dermason fasulye', image: '/images/sarkuteri/kuru-fasulye.jpg' },
  { id: 57, name: 'Badem', description: 'Çiğ badem', image: '/images/sarkuteri/badem.jpg' },
  { id: 58, name: 'Ceviz', description: 'İç ceviz', image: '/images/sarkuteri/ceviz.jpg' },
  { id: 59, name: 'Fındık', description: 'Kavrulmuş fındık', image: '/images/sarkuteri/findik.jpg' },
  { id: 60, name: 'Antep Fıstığı', description: 'Antep fıstığı', image: '/images/sarkuteri/antep-fistigi.jpg' },
]

export default function SarkuteriPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-dark-light to-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
            <span className="gradient-text">Şarküteri</span> Ürünlerimiz
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            En kaliteli şarküteri ürünleri, taze peynirler, zeytinler ve daha fazlası. 
            Güvenilir tedarikçilerden aldığımız ürünleri sizlerle buluşturuyoruz.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium">
              🧀 60+ Çeşit Ürün
            </span>
            <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium">
              ✨ Kalite Garantisi
            </span>
            <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium">
              🏆 Güvenilir Kaynak
            </span>
          </div>
        </div>
      </section>

      {/* Ürün Listesi */}
      <section className="py-16 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Tüm Şarküteri Ürünlerimiz"
            subtitle="Kaliteli peynir, et ürünleri, bakliyat ve daha fazlası"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {sarkuteriUrunleri.map((urun) => (
              <ProductCard key={urun.id} product={urun} />
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <CTA variant="whatsapp" />
    </div>
  )
}

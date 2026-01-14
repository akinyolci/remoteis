import React from 'react';
import { Link } from 'react-router-dom';
import LandingLayout from '../layouts/LandingLayout';
import Marquee from '../components/Marquee';
import CounterStats from '../components/CounterStats';
import { Users, Globe, Clock, Search, Filter, Bell, Code, Palette, Headphones, Megaphone } from 'lucide-react';

const UzaktanIsIlanlari = (): JSX.Element => {
  return (
    <LandingLayout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Uzaktan İş İlanları
            </h1>
            <p className="mt-5 text-lg md:text-xl text-gray-600 leading-relaxed">
              Uzaktan, hibrit ve evden çalışma fırsatlarını yüzlerce platformdan senin için tarıyoruz.
              Yeni ilanlar yayınlandığında e-posta ve WhatsApp ile anında haberin olsun.
            </p>
            <div className="mt-8">
              <Link
                to="/signup"
                className="inline-flex items-center bg-primary text-white px-5 py-3 rounded-lg font-semibold hover:bg-red-500 shadow-sm hover:shadow-md transition"
              >
                👉 Ücretsiz iş alarmı oluştur
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Marquee
        images={[
          '/images/apple.svg',
          '/images/amazon.svg',
          '/images/microsoft.svg',
          '/images/netflix.svg',
          '/images/paypal.svg',
          '/images/visa.svg',
          '/images/nike.svg',
        ]}
        titleText="Remote’a açık şirketlerden mini vitrin"
        contained
        compact
        showBorders={false}
        bgClass="bg-primary"
        dark
        titleClassName="text-white/90"
      />

      {/* Counter section (not full-width, gradient card) */}
      <CounterStats
        title="Neden kullanıcılar remoteis.co'ya güveniyor?"
        items={[
          { label: 'İncelenen ilan', value: '100', suffix: 'k' },
          { label: 'Oluşturulan iş alarmı', value: '35', suffix: 'k' },
          { label: 'Görülen fırsat', value: '9.8', suffix: 'k' },
          { label: 'Aktif kullanıcı', value: '6.2', suffix: 'k' },
        ]}
      />

      {/* Neden hızlı kapanır */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Uzaktan iş ilanları neden hızlı kapanır?
            </h2>
            <p className="mt-3 text-gray-600">
              Rekabet yüksek, başvurular global ve fırsatlar kısa sürede tükeniyor.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Rekabet</h3>
              <p className="text-gray-600 text-sm">Uzaktan roller dünya genelinde daha fazla aday tarafından takip edilir.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Globe className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Global başvuru</h3>
              <p className="text-gray-600 text-sm">Coğrafi sınır yok; şirketler en hızlı ve uygun adayları seçer.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Manuel takip zorluğu</h3>
              <p className="text-gray-600 text-sm">Platformları tek tek kontrol etmek zaman kaybettirir ve fırsatlar kaçar.</p>
            </div>
          </div>
        </div>
      </section>

      {/* remoteis.co nasıl bulur */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              remoteis.co uzaktan iş ilanlarını nasıl bulur?
            </h2>
            <p className="mt-3 text-gray-600">
              Sürekli tarama, akıllı eşleştirme ve anlık bildirimi tek yerde birleştiriyoruz.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Çoklu platform tarama</h3>
              <p className="text-gray-600 text-sm">Global ve yerel onlarca kaynağı sürekli tararız.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Filter className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Otomatik eşleştirme</h3>
              <p className="text-gray-600 text-sm">Tercih ve anahtar kelimelerine uygun ilanlar öne çıkar.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Bell className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Gerçek zamanlı bildirim</h3>
              <p className="text-gray-600 text-sm">Yeni fırsatlarda e‑posta ve WhatsApp ile anında haberin olur.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hangi işler */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Hangi uzaktan işler için uygundur?
            </h2>
            <p className="mt-3 text-gray-600">
              En popüler uzaktan iş kategorilerinden bazıları:
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Code className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-gray-900">Yazılım</h3>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Palette className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-gray-900">Grafik tasarım</h3>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Headphones className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-gray-900">Çağrı merkezi</h3>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Megaphone className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-gray-900">Dijital pazarlama</h3>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Uzaktan iş ilanları için sıkça sorulan sorular
            </h2>
            <p className="mt-3 text-gray-600">
              Aklına takılanları hızlıca yanıtlayalım.
            </p>
          </div>
          <div className="mt-10 max-w-3xl mx-auto bg-white rounded-2xl border border-gray-200 divide-y shadow-sm">
            <details className="group p-6">
              <summary className="cursor-pointer list-none flex items-start justify-between">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 pr-4">Uzaktan iş ilanları nasıl bulunur?</h3>
                <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">⌄</span>
              </summary>
              <div className="mt-3 text-gray-600">
                Uzaktan iş ilanları birçok platformda yayınlanır; remoteis.co bu kaynakları otomatik tarar ve kriterlerine uygun fırsatlarda seni anında bilgilendirir.
              </div>
            </details>
            <details className="group p-6">
              <summary className="cursor-pointer list-none flex items-start justify-between">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 pr-4">Çağrı merkezi uzaktan iş ilanları var mı?</h3>
                <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">⌄</span>
              </summary>
              <div className="mt-3 text-gray-600">
                Evet. Uzaktan, hibrit ve ofisten çağrı merkezi ilanlarını takip eder; yeni fırsatlarda e‑posta ve WhatsApp ile haber veririz.
              </div>
            </details>
            <details className="group p-6">
              <summary className="cursor-pointer list-none flex items-start justify-between">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 pr-4">Online iş ilanları nasıl bulunur?</h3>
                <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">⌄</span>
              </summary>
              <div className="mt-3 text-gray-600">
                remoteis.co online ve freelance fırsatları da tarar; sana uygun yeni ilanları anında bildirir.
              </div>
            </details>
            <details className="group p-6">
              <summary className="cursor-pointer list-none flex items-start justify-between">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 pr-4">Bildirimleri nasıl açarım?</h3>
                <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">⌄</span>
              </summary>
              <div className="mt-3 text-gray-600">
                Kayıt sonrası Ayarlar &gt; Bildirimler bölümünden e‑posta ve WhatsApp bildirimlerini etkinleştirebilirsin.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Internal link + Final CTA */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 bg-white border border-gray-200 rounded-2xl p-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Uzaktan iş fırsatlarını kaçırma</h3>
              <p className="text-gray-600 mt-1">Dakikalar içinde ücretsiz alarm oluştur.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/signup"
                className="inline-flex items-center bg-primary text-white px-5 py-3 rounded-lg font-semibold hover:bg-red-500 shadow-sm hover:shadow-md transition"
              >
                👉 Ücretsiz alarm oluştur
              </Link>
              <Link to="/freelance-is-ilanlari" className="text-primary font-semibold hover:underline">
                freelance işler
              </Link>
            </div>
          </div>
        </div>
      </section>
    </LandingLayout>
  );
};

export default UzaktanIsIlanlari;


import React from 'react';
import { Link } from 'react-router-dom';
import LandingLayout from '../layouts/LandingLayout';
import Marquee from '../components/Marquee';
import FreelanceJobFeed from '../components/FreelanceJobFeed';

const FreelanceIsIlanlari = (): JSX.Element => {
  return (
    <LandingLayout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Freelance İş İlanları
            </h1>
            <p className="mt-5 text-lg md:text-xl text-gray-600 leading-relaxed">
              Freelance ve proje bazlı iş ilanlarını yüzlerce platformdan tek yerde topluyoruz.
              Sana uygun işler çıktığında anında bildirim al.
            </p>
            <div className="mt-8">
              <Link
                to="/signup"
                className="inline-flex items-center bg-primary text-white px-5 py-3 rounded-lg font-semibold hover:bg-red-500 shadow-sm hover:shadow-md transition"
              >
                👉 Freelance iş alarmı oluştur
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Freelance özel canlı akış */}
      <FreelanceJobFeed />
      <Marquee />

      {/* Nerelerde yayınlanır */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Freelance iş ilanları nerelerde yayınlanır?
            </h2>
          </div>
          <div className="mt-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Global platformlar</h3>
              <p className="text-gray-600">Upwork, Fiverr, Toptal gibi global ağlar.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Yerel siteler</h3>
              <p className="text-gray-600">Türkiye’de yaygın ilân ve topluluk platformları.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Şirket sayfaları</h3>
              <p className="text-gray-600">Ajans ve şirketlerin kariyer sayfaları.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Neden remoteis.co */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Freelance işler için remoteis.co neden avantajlı?
            </h2>
          </div>
          <div className="mt-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Zaman kazancı</h3>
              <p className="text-gray-600">Onlarca kaynağı tek tek gezmek yerine otomatik takip.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Erken başvuru</h3>
              <p className="text-gray-600">Yeni ilanları anında gör, şansını artır.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Filtrelenmiş ilanlar</h3>
              <p className="text-gray-600">İlgi alanına uygun, kalitesi yüksek ilanlar öne çıkar.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Alanlar */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Hangi freelance alanları desteklenir?
            </h2>
          </div>
          <div className="mt-8 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900">Grafik tasarım</h3>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900">Yazılım</h3>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900">İçerik</h3>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900">Video</h3>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Freelance iş ilanları hakkında sıkça sorulan sorular
            </h2>
          </div>
          <div className="mt-8 max-w-3xl mx-auto bg-white rounded-2xl border border-gray-200 divide-y">
            <details className="group p-6">
              <summary className="cursor-pointer list-none flex items-start justify-between">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 pr-4">Freelance ilanları nasıl takip edilir?</h3>
                <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">⌄</span>
              </summary>
              <div className="mt-3 text-gray-600">
                remoteis.co, global ve yerel kaynakları tarar; sana uygun çıktığında anında bilgilendirir.
              </div>
            </details>
            <details className="group p-6">
              <summary className="cursor-pointer list-none flex items-start justify-between">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 pr-4">Hangi alanlarda freelance iş var?</h3>
                <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">⌄</span>
              </summary>
              <div className="mt-3 text-gray-600">
                Tasarım, yazılım, içerik, video ve daha fazlası. Tercihlerine göre filtreleyebilirsin.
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
              <h3 className="text-xl font-bold text-gray-900">Yeni freelance işleri kaçırma</h3>
              <p className="text-gray-600 mt-1">Dakikalar içinde ücretsiz alarm oluştur.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/signup"
                className="inline-flex items-center bg-primary text-white px-5 py-3 rounded-lg font-semibold hover:bg-red-500 shadow-sm hover:shadow-md transition"
              >
                👉 Ücretsiz alarm oluştur
              </Link>
              <Link to="/online-is-ilanlari" className="text-primary font-semibold hover:underline">
                online çalışma ilanları
              </Link>
            </div>
          </div>
        </div>
      </section>
    </LandingLayout>
  );
};

export default FreelanceIsIlanlari;


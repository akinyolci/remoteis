import React from 'react';
import { Link } from 'react-router-dom';
import LandingLayout from '../layouts/LandingLayout';
import Marquee from '../components/Marquee';

const OnlineIsIlanlari = (): JSX.Element => {
  return (
    <LandingLayout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Online İş İlanları
            </h1>
            <p className="mt-5 text-lg md:text-xl text-gray-600 leading-relaxed">
              Online, uzaktan ve freelance iş ilanlarını tek tek aramak yerine
              remoteis.co senin için takip eder, sana haber verir.
            </p>
            <div className="mt-8">
              <Link
                to="/signup"
                className="inline-flex items-center bg-primary text-white px-5 py-3 rounded-lg font-semibold hover:bg-red-500 shadow-sm hover:shadow-md transition"
              >
                👉 Online iş alarmı oluştur
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Marquee />

      {/* Online iş ilanları nedir */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Online iş ilanları nedir?
            </h2>
          </div>
          <div className="mt-8 max-w-3xl mx-auto bg-white border border-gray-200 rounded-2xl p-6 text-center">
            <p className="text-gray-600">
              İnternet üzerinden yürütülebilen; uzaktan, freelance veya proje bazlı çalışma modellerine uygun iş fırsatlarıdır.
              Görevler genellikle dijital araçlarla tamamlanır ve konum bağımsızdır.
            </p>
          </div>
        </div>
      </section>

      {/* Kimler için uygundur */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Online iş ilanları kimler için uygundur?
            </h2>
          </div>
          <div className="mt-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Öğrenciler</h3>
              <p className="text-gray-600">Esnek saatlerde tecrübe kazanmak isteyenler.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Freelance çalışanlar</h3>
              <p className="text-gray-600">Portföyünü büyütmek ve düzenli iş akışı sağlamak isteyenler.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Ek gelir arayanlar</h3>
              <p className="text-gray-600">Kısa süreli, proje bazlı görevlerle ek gelir elde etmek isteyenler.</p>
            </div>
          </div>
        </div>
      </section>

      {/* En kolay yol */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Online iş ilanlarını takip etmenin en kolay yolu
            </h2>
          </div>
          <div className="mt-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Otomatik takip</h3>
              <p className="text-gray-600">remoteis.co onlarca kaynağı sürekli tarar.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Kişisel eşleştirme</h3>
              <p className="text-gray-600">Tercih ve anahtar kelimelerine göre en uygun ilanlar öne çıkar.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Anlık bildirim</h3>
              <p className="text-gray-600">E‑posta ve WhatsApp ile ilk sen öğren.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Online iş ilanları FAQ</h2>
          </div>
          <div className="mt-8 max-w-3xl mx-auto bg-white rounded-2xl border border-gray-200 divide-y">
            <details className="group p-6">
              <summary className="cursor-pointer list-none flex items-start justify-between">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 pr-4">Online iş ilanları nasıl bulunur?</h3>
                <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">⌄</span>
              </summary>
              <div className="mt-3 text-gray-600">
                remoteis.co yüzlerce kaynağı tarar ve sana uygun yeni ilanlar yayınlandığında anında bildirir.
              </div>
            </details>
            <details className="group p-6">
              <summary className="cursor-pointer list-none flex items-start justify-between">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 pr-4">Hangi beceriler öne çıkar?</h3>
                <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">⌄</span>
              </summary>
              <div className="mt-3 text-gray-600">
                Dijital iletişim, zaman yönetimi ve işine uygun teknik beceriler (tasarım, yazılım, içerik vb.).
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
              <h3 className="text-xl font-bold text-gray-900">Online iş fırsatlarını kaçırma</h3>
              <p className="text-gray-600 mt-1">Dakikalar içinde ücretsiz alarm oluştur.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/signup"
                className="inline-flex items-center bg-primary text-white px-5 py-3 rounded-lg font-semibold hover:bg-red-500 shadow-sm hover:shadow-md transition"
              >
                👉 Ücretsiz alarm oluştur
              </Link>
              <Link to="/uzaktan-is-ilanlari" className="text-primary font-semibold hover:underline">
                uzaktan çalışma fırsatları
              </Link>
            </div>
          </div>
        </div>
      </section>
    </LandingLayout>
  );
};

export default OnlineIsIlanlari;


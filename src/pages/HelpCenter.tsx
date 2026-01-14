import React from 'react';
import LandingLayout from '../layouts/LandingLayout';
import { Link } from 'react-router-dom';

type QA = {
    q: string;
    a: React.ReactNode;
};

const faqs: QA[] = [
    {
        q: 'remoteis.co nasıl çalışır?',
        a: (
            <div className="space-y-2 text-gray-600">
                <p>Yüzlerce platformdaki ilanları toplar, profil tercihlerinize göre puanlar ve “eşleşme” yüzdesi üretiriz. En iyi ilanlar çıktığında e‑posta ve (isteğe bağlı) WhatsApp ile bildirim göndeririz.</p>
                <ul className="list-disc pl-5">
                    <li>Kaynaklar: LinkedIn, Upwork, Freelancer, Indeed, Kariyer.net, vb.</li>
                    <li>Tercihler: çalışma modeli, alan, konum, bildirim kanalı</li>
                    <li>Akış: Anasayfadaki canlı akış örnektir; gerçek bildirimler kayıt sonrası açılır.</li>
                </ul>
            </div>
        ),
    },
    {
        q: 'Ücretsiz mi? Ücretler nasıl?',
        a: (
            <p className="text-gray-600">
                Ücretsiz iş alarmı oluşturabilirsiniz. Gelişmiş filtreler ve öncelikli bildirimler için ücretli planlarımız bulunur. Güncel fiyat ve özellikleri “Fiyatlandırma” bölümünden görebilirsiniz.
            </p>
        ),
    },
    {
        q: 'WhatsApp bildirimlerini nasıl açarım?',
        a: (
            <div className="space-y-2 text-gray-600">
                <p>Kaydolduktan sonra “Ayarlar &gt; Bildirimler” bölümünden WhatsApp’ı etkinleştirin ve onay verin. Her zaman kapatabilirsiniz.</p>
            </div>
        ),
    },
    {
        q: 'Eşleşme yüzdesi ne demek?',
        a: (
            <p className="text-gray-600">
                İlan ile tercih/anahtar kelime geçmişiniz arasındaki benzerlik skorudur. Tam otomatik bir karar değildir; en iyi aday ilanları öne çıkarmak için kullanılır.
            </p>
        ),
    },
    {
        q: 'Hesabımı nasıl silebilirim?',
        a: (
            <p className="text-gray-600">
                “Ayarlar &gt; Hesap” bölümünden kalıcı silme talebi oluşturabilirsiniz. Talep onaylandığında verileriniz, Gizlilik Politikası’ndaki saklama süreleri doğrultusunda silinir/anomize edilir.
            </p>
        ),
    },
    {
        q: 'Çağrı merkezi iş ilanları nasıl bulunur?',
        a: (
            <p className="text-gray-600">
                Çağrı merkezi iş ilanları; uzaktan (remote), hibrit veya ofisten çalışma seçenekleriyle birçok farklı platformda yayınlanır. Ancak bu ilanlar genellikle kısa sürede başvuruya kapanır. remoteis.co, çağrı merkezi iş ilanlarını yüzlerce platformdan otomatik olarak tarar ve kriterlerine uygun yeni ilanlar yayınlandığında seni e-posta veya WhatsApp bildirimi ile anında haberdar eder. Böylece çağrı merkezi iş fırsatlarını kaçırmadan hızlıca başvuru yapabilirsin.
            </p>
        ),
    },
    {
        q: 'Online iş ilanları nasıl bulunur?',
        a: (
            <p className="text-gray-600">
                Online iş ilanları; uzaktan, freelance, hibrit veya proje bazlı çalışmaya uygun pozisyonların yayınlandığı birçok farklı platformda yer alır. Ancak bu ilanları manuel olarak takip etmek zaman alıcıdır ve fırsatlar hızlıca kapanabilir. remoteis.co, online iş ilanlarını yüzlerce kaynaktan otomatik olarak tarar ve sana uygun yeni ilanlar yayınlandığında e-posta veya WhatsApp bildirimi ile anında haber verir. Böylece online iş fırsatlarını kaçırmadan hızlıca başvuru yapabilirsin.
            </p>
        ),
    },
];

const quickLinks = [
    { title: 'Kayıt Ol', href: '/signup' },
    { title: 'Nasıl Çalışır', href: '/#nasil-calisir' },
    { title: 'Fiyatlandırma', href: '/#fiyatlandirma' },
    { title: 'Destek', href: '/support' },
    { title: 'İletişim', href: '/contact' },
];

const HelpCenter = (): JSX.Element => {
    return (
        <LandingLayout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <div className="mb-10">
                    <h1 className="text-4xl font-bold text-gray-900 mb-3">Yardım Merkezi</h1>
                    <p className="text-lg text-gray-600">
                        Sıkça sorulan sorular, başlangıç rehberi ve hesap işlemleri. Aradığını bulamazsan
                        <a href="/contact" className="text-primary font-medium hover:underline"> iletişime geç</a>.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl border border-gray-200 divide-y">
                            {faqs.map((item, i) => (
                                <details key={i} className="group p-6">
                                    <summary className="cursor-pointer list-none flex items-start justify-between">
                                        <h3 className="text-base md:text-lg font-semibold text-gray-900 pr-4">{item.q}</h3>
                                        <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">⌄</span>
                                    </summary>
                                    <div className="mt-4">{item.a}</div>
                                </details>
                            ))}
                        </div>
                    </div>

                    <aside className="space-y-4">
                        <div className="bg-white rounded-2xl border border-gray-200 p-6">
                            <h4 className="text-sm font-bold text-gray-900 mb-3">Hızlı Bağlantılar</h4>
                            <ul className="space-y-2">
                                {quickLinks.map((l) => (
                                    <li key={l.href}>
                                        <Link to={l.href} className="text-gray-600 hover:text-primary">{l.title}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="bg-white rounded-2xl border border-gray-200 p-6">
                            <h4 className="text-sm font-bold text-gray-900 mb-2">Destek</h4>
                            <p className="text-sm text-gray-600">Bize e‑posta ile ulaş:</p>
                            <a href="mailto:support@remoteis.co" className="text-sm font-medium text-primary">support@remoteis.co</a>
                        </div>
                    </aside>
                </div>
            </div>
        </LandingLayout>
    );
};

export default HelpCenter;


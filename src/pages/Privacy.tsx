import React from 'react';
import LandingLayout from '../layouts/LandingLayout';

const Privacy = (): JSX.Element => {
    return (
        <LandingLayout>
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Gizlilik Politikası</h1>
                <p className="text-sm text-gray-400 mb-8">Son güncelleme: 11 Ocak 2026</p>

                <div className="prose prose-lg text-gray-700">
                    <p>
                        remoteis.co olarak kişisel verilerinizi, yürürlükteki mevzuata uygun şekilde ve şeffaflık ilkesiyle işleriz.
                        Bu metin; hangi verileri topladığımızı, hangi amaçlarla işlediğimizi ve haklarınızı açıklar.
                    </p>

                    <h2>Topladığımız Veriler</h2>
                    <ul>
                        <li>Hesap verileri: ad, e‑posta, tercih ettiğiniz dil, bildirim tercihleri.</li>
                        <li>Profil tercihleri: çalışma modeli, alanlar, konum, anahtar kelimeler.</li>
                        <li>Teknik veriler: IP, cihaz ve tarayıcı bilgisi, kullanım analitiği (çerezler/benzeri teknolojiler).</li>
                        <li>İletişim kayıtları: destek talepleri, geri bildirimler.</li>
                    </ul>

                    <h2>İşleme Amaçları</h2>
                    <ul>
                        <li>Size uygun iş ilanlarını bulmak ve bildirim göndermek.</li>
                        <li>Hizmetin güvenliğini sağlamak, performans ve deneyimi iyileştirmek.</li>
                        <li>Hesap/abonelik süreçlerini yürütmek, mevzuat yükümlülüklerini yerine getirmek.</li>
                    </ul>

                    <h2>Hukuki Dayanaklar</h2>
                    <p>
                        Sözleşmenin ifası, meşru menfaat, hukuki yükümlülük ve açık rıza (ör. WhatsApp bildirimleri) gibi
                        dayanaklara dayanırız.
                    </p>

                    <h2>Çerezler</h2>
                    <p>
                        Oturum ve analitik çerezler kullanabiliriz. Tarayıcı ayarlarından çerezleri kontrol edebilir veya
                        silebilirsiniz. Çerezleri tamamen kapatmanız bazı özellikleri etkileyebilir.
                    </p>

                    <h2>Üçüncü Taraflarla Paylaşım</h2>
                    <p>
                        Hizmeti sağlamak için altyapı/analitik sağlayıcılarıyla sınırlı paylaşım yapılabilir. Bu sağlayıcılar
                        verileri bizim adımıza işler ve gerekli güvenlik önlemlerine tabidir.
                    </p>

                    <h2>Veri Saklama Süreleri</h2>
                    <p>
                        Hesabınız aktif olduğu sürece verileriniz saklanır. Hesabınızı sildikten sonra; yasal yükümlülükler ve
                        meşru menfaat kapsamında gereken süre boyunca asgari düzeyde muhafaza edilebilir ve akabinde silinir/anomize edilir.
                    </p>

                    <h2>Haklarınız</h2>
                    <ul>
                        <li>Erişim, düzeltme, silme, işlemeyi kısıtlama ve itiraz hakkı</li>
                        <li>Taşınabilirlik hakkı (uygunsa)</li>
                        <li>Rızayı geri çekme (ör. WhatsApp bildirimleri)</li>
                    </ul>
                    <p>
                        Talepleriniz için: <a href="mailto:support@remoteis.co">support@remoteis.co</a>
                    </p>

                    <h2>Güvenlik</h2>
                    <p>
                        Uygun teknik ve idari tedbirleri uygularız. İnternet üzerinden aktarımların %100 güvenli olmadığını hatırlatırız.
                    </p>

                    <h2>Değişiklikler</h2>
                    <p>
                        Politikayı zaman zaman güncelleyebiliriz. En güncel sürüm bu sayfada yayınlanır.
                    </p>
                </div>
            </div>
        </LandingLayout>
    );
};

export default Privacy;


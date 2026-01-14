import React from 'react';
import LandingLayout from '../layouts/LandingLayout';

const Terms = (): JSX.Element => {
    return (
        <LandingLayout>
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Kullanım Koşulları</h1>
                <p className="text-sm text-gray-400 mb-8">Son güncelleme: 11 Ocak 2026</p>

                <div className="prose prose-lg text-gray-700">
                    <p>
                        Bu koşullar, remoteis.co hizmetlerinin (web sitesi ve ilişkili özellikler) kullanımına dair kuralları açıklar.
                        Hizmeti kullanarak bu koşulları kabul etmiş sayılırsınız.
                    </p>

                    <h2>Hizmetin Kapsamı</h2>
                    <p>
                        remoteis.co, farklı platformlardaki iş ilanlarını toplar, filtreler ve kişisel tercihlerinize göre
                        puanlayarak size bildirimler sunar. İş ilanlarının doğruluğu ve güncelliği üçüncü taraf kaynaklara bağlıdır.
                    </p>

                    <h2>Hesap ve Güvenlik</h2>
                    <ul>
                        <li>Hesabınızdan gerçekleşen tüm işlemlerden siz sorumlusunuz.</li>
                        <li>Şifrenizi güvende tutmalı, şüpheli durumda derhal bize bildirmelisiniz.</li>
                    </ul>

                    <h2>Kullanım Kuralları</h2>
                    <ul>
                        <li>Hizmeti hukuka aykırı biçimde kullanamaz, otomatik tarama/spam faaliyetlerinde bulunamazsınız.</li>
                        <li>Hizmetten elde edilen verileri yeniden satma/dağıtma gibi amaçlarla ticari olarak kullanamazsınız.</li>
                    </ul>

                    <h2>Ücretlendirme ve İptal</h2>
                    <p>
                        Ücretsiz planın yanında ücretli planlar sunulabilir. Ücretler, plan özellikleri ve faturalama döngüsü
                        sitede ilan edilir. Abonelik, dönem sonunda yenilenir ve istediğiniz zaman iptal edebilirsiniz.
                    </p>

                    <h2>Fikri Mülkiyet</h2>
                    <p>
                        Site ve içeriğine ilişkin tüm haklar remoteis.co’ya aittir. Logolar, görseller ve yazılımlar telif
                        haklarıyla korunur.
                    </p>

                    <h2>Garantilerin Reddi</h2>
                    <p>
                        Hizmet “olduğu gibi” sunulur. Herhangi bir iş ilanının mevcutlığına, doğruluğuna, ücret/çalışma şartlarına
                        dair garanti verilmez.
                    </p>

                    <h2>Sorumluluk Sınırlaması</h2>
                    <p>
                        remoteis.co, dolaylı, arızi, özel veya sonuçsal zararlardan sorumlu değildir. Toplam sorumluluk,
                        varsa son 3 ayda ödediğiniz ücretle sınırlıdır.
                    </p>

                    <h2>Değişiklikler</h2>
                    <p>
                        Koşulları zaman zaman güncelleyebiliriz. Güncellemeler sitede yayımlandığı anda yürürlüğe girer.
                    </p>

                    <h2>İletişim</h2>
                    <p>
                        Sorularınız için: <a href="mailto:support@remoteis.co">support@remoteis.co</a>
                    </p>
                </div>
            </div>
        </LandingLayout>
    );
};

export default Terms;


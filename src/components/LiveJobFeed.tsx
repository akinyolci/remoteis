import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

type FeedItem = {
    id: number;
    platform: string; // Kısa isim rozette gösterilecek
    source: string;   // Kaynak ismi (LinkedIn, Upwork, Fiverr, vb.)
    role: string;
    company: string;
    type?: 'Tam Zamanlı' | 'Sözleşmeli' | 'Gig';
    match?: number;
};

const SEED_ITEMS: FeedItem[] = [
    // LinkedIn / Tam Zamanlı
    { id: 1, platform: 'LinkedIn', source: 'LinkedIn', role: 'Frontend Geliştirici', company: 'Tesla', type: 'Tam Zamanlı', match: 93 },
    { id: 2, platform: 'LinkedIn', source: 'LinkedIn', role: 'Kıdemli React Mühendisi', company: 'Apple', type: 'Tam Zamanlı', match: 95 },
    { id: 3, platform: 'LinkedIn', source: 'LinkedIn', role: 'Ürün Yöneticisi', company: 'Stripe', type: 'Tam Zamanlı', match: 90 },
    { id: 4, platform: 'LinkedIn', source: 'LinkedIn', role: 'Veri Bilimci', company: 'Netflix', type: 'Tam Zamanlı', match: 92 },
    { id: 5, platform: 'LinkedIn', source: 'LinkedIn', role: 'Mobil Geliştirici (React Native)', company: 'Uber', type: 'Tam Zamanlı', match: 91 },
    // Indeed / Tam Zamanlı
    { id: 6, platform: 'Indeed', source: 'Indeed', role: 'Full Stack Developer', company: 'StartupX', type: 'Tam Zamanlı', match: 89 },
    { id: 7, platform: 'Indeed', source: 'Indeed', role: 'QA Otomasyon Mühendisi', company: 'PayPal', type: 'Tam Zamanlı', match: 87 },
    { id: 8, platform: 'Indeed', source: 'Indeed', role: 'Site Reliability Engineer', company: 'Atlassian', type: 'Tam Zamanlı', match: 90 },
    // Toptal / Sözleşmeli
    { id: 9, platform: 'Toptal', source: 'Toptal', role: 'Senior Product Manager', company: 'Remote Co.', type: 'Sözleşmeli', match: 94 },
    { id: 10, platform: 'Toptal', source: 'Toptal', role: 'Go Backend Geliştirici', company: 'FinTech Labs', type: 'Sözleşmeli', match: 92 },
    // Kariyer.net / Tam Zamanlı
    { id: 11, platform: 'Kariyer', source: 'Kariyer.net', role: 'Veri Analisti', company: 'Trendyol', type: 'Tam Zamanlı', match: 88 },
    { id: 12, platform: 'Kariyer', source: 'Kariyer.net', role: 'DevOps Mühendisi', company: 'Hepsiburada', type: 'Tam Zamanlı', match: 90 },
    { id: 13, platform: 'Kariyer', source: 'Kariyer.net', role: 'UI/UX Tasarımcısı', company: 'Peak', type: 'Tam Zamanlı', match: 86 },
    // Glassdoor / Tam Zamanlı
    { id: 14, platform: 'Glassdoor', source: 'Glassdoor', role: 'Platform Mühendisi', company: 'Meta', type: 'Tam Zamanlı', match: 91 },
    { id: 15, platform: 'Glassdoor', source: 'Glassdoor', role: 'Cloud Architect', company: 'Google', type: 'Tam Zamanlı', match: 93 },
    // Upwork / Gig
    { id: 16, platform: 'Upwork', source: 'Upwork', role: 'Tek Seferlik: Next.js Landing Page', company: 'GrowthStudio', type: 'Gig', match: 96 },
    { id: 17, platform: 'Upwork', source: 'Upwork', role: 'Haftalık: Shopify Tema Düzeltmesi', company: 'Ecom Buzz', type: 'Gig', match: 94 },
    { id: 18, platform: 'Upwork', source: 'Upwork', role: 'Tek Seferlik: React Form Hatası', company: 'Local Agency', type: 'Gig', match: 92 },
    // Fiverr / Gig
    { id: 19, platform: 'Fiverr', source: 'Fiverr', role: 'Tek Seferlik: Figma’dan HTML/CSS', company: 'Personal Client', type: 'Gig', match: 95 },
    { id: 20, platform: 'Fiverr', source: 'Fiverr', role: 'Tek Seferlik: Logo & UI Kit', company: 'Startup Seed', type: 'Gig', match: 90 },
    { id: 21, platform: 'Fiverr', source: 'Fiverr', role: 'WordPress Hız Optimizasyonu', company: 'SMB Brand', type: 'Gig', match: 92 },
    // Freelancer / Gig
    { id: 22, platform: 'Freelancer', source: 'Freelancer', role: 'Landing Page Optimize', company: 'AdTech Co', type: 'Gig', match: 90 },
    { id: 23, platform: 'Freelancer', source: 'Freelancer', role: 'Vue -> React Migrasyonu', company: 'SaaSify', type: 'Gig', match: 91 },
    // Remote OK / Sözleşmeli
    { id: 24, platform: 'RemoteOK', source: 'Remote OK', role: 'React/Node Mühendisi', company: 'RemoteOps', type: 'Sözleşmeli', match: 92 },
    { id: 25, platform: 'RemoteOK', source: 'Remote OK', role: 'Python Data Engineer', company: 'DataForge', type: 'Sözleşmeli', match: 90 },
    // WeWorkRemotely / Sözleşmeli
    { id: 26, platform: 'WWR', source: 'WeWorkRemotely', role: 'Product Designer', company: 'DesignPro', type: 'Sözleşmeli', match: 91 },
    { id: 27, platform: 'WWR', source: 'WeWorkRemotely', role: 'React Native Developer', company: 'MobileWave', type: 'Sözleşmeli', match: 93 },
    // Wellfound / Tam Zamanlı
    { id: 28, platform: 'Wellfound', source: 'Wellfound', role: 'Founding Engineer', company: 'Stealth AI', type: 'Tam Zamanlı', match: 89 },
    // PeoplePerHour / Gig
    { id: 29, platform: 'PPH', source: 'PeoplePerHour', role: 'Tek Seferlik: Tailwind Düzenleme', company: 'CafePOS', type: 'Gig', match: 88 },
    { id: 30, platform: 'PPH', source: 'PeoplePerHour', role: 'SEO Teknik Denetim', company: 'Blog Inc', type: 'Gig', match: 86 },
    // Guru / Gig
    { id: 31, platform: 'Guru', source: 'Guru', role: 'Tek Seferlik: API Entegrasyonu', company: 'Local ERP', type: 'Gig', match: 90 },
    // Dribbble / Tasarım
    { id: 32, platform: 'Dribbble', source: 'Dribbble', role: 'UI Kit Tasarımcısı', company: 'Brandify', type: 'Sözleşmeli', match: 88 },
    // Behance / Tasarım
    { id: 33, platform: 'Behance', source: 'Behance', role: 'Dashboard UI Tasarımı', company: 'FinOps', type: 'Sözleşmeli', match: 87 },
    // Remotive / Remote
    { id: 34, platform: 'Remotive', source: 'Remotive', role: 'Backend (Node.js)', company: 'Global SaaS', type: 'Sözleşmeli', match: 90 },
    // FlexJobs
    { id: 35, platform: 'FlexJobs', source: 'FlexJobs', role: 'Technical Writer', company: 'DocsPro', type: 'Sözleşmeli', match: 85 },
    // Hired / Tam Zamanlı
    { id: 36, platform: 'Hired', source: 'Hired', role: 'Site Reliability Engineer', company: 'CloudBase', type: 'Tam Zamanlı', match: 90 },
    // Greenhouse / Lever (ATS)
    { id: 37, platform: 'Greenhouse', source: 'Greenhouse', role: 'Data Platform Engineer', company: 'Notion', type: 'Tam Zamanlı', match: 92 },
    { id: 38, platform: 'Lever', source: 'Lever', role: 'Security Engineer', company: 'Linear', type: 'Tam Zamanlı', match: 91 },
    // AngelList / Wellfound
    { id: 39, platform: 'Wellfound', source: 'Wellfound', role: 'Founders Associate', company: 'HealthTech', type: 'Tam Zamanlı', match: 84 },
    // Bionluk (TR freelance)
    { id: 40, platform: 'Bionluk', source: 'Bionluk', role: 'Tek Seferlik: Kurumsal Broşür', company: 'Ajans X', type: 'Gig', match: 89 },
    { id: 41, platform: 'Bionluk', source: 'Bionluk', role: 'Tek Seferlik: React İyileştirme', company: 'Yerel Girişim', type: 'Gig', match: 90 },
    // Remote / çeşitli
    { id: 42, platform: 'Remote OK', source: 'Remote OK', role: 'DevRel Mühendisi', company: 'APIverse', type: 'Sözleşmeli', match: 86 },
    { id: 43, platform: 'WWR', source: 'WeWorkRemotely', role: 'Content Designer', company: 'DocsLab', type: 'Sözleşmeli', match: 85 },
    // Fiverr/Upwork kısa işler
    { id: 44, platform: 'Fiverr', source: 'Fiverr', role: 'Tek Seferlik: Next.js Hatası', company: 'Shop Theme', type: 'Gig', match: 94 },
    { id: 45, platform: 'Upwork', source: 'Upwork', role: 'Tek Seferlik: Stripe Checkout', company: 'Course App', type: 'Gig', match: 95 },
    { id: 46, platform: 'Upwork', source: 'Upwork', role: '1 Haftalık: React Tablo', company: 'Ops Tool', type: 'Gig', match: 92 },
    { id: 47, platform: 'Freelancer', source: 'Freelancer', role: 'Tek Seferlik: Firebase Kuralı', company: 'Side Project', type: 'Gig', match: 90 },
    { id: 48, platform: 'PPH', source: 'PeoplePerHour', role: 'Tek Seferlik: SEO Schema', company: 'Local Biz', type: 'Gig', match: 88 },
    { id: 49, platform: 'Dribbble', source: 'Dribbble', role: 'SaaS Dashboard UI', company: 'Data SaaS', type: 'Sözleşmeli', match: 87 },
    { id: 50, platform: 'LinkedIn', source: 'LinkedIn', role: 'ML Engineer', company: 'OpenAI', type: 'Tam Zamanlı', match: 93 },
];

const badgeClassBySource: Record<string, string> = {
    LinkedIn: 'bg-blue-100 text-blue-700',
    Upwork: 'bg-emerald-100 text-emerald-700',
    Freelancer: 'bg-indigo-100 text-indigo-700',
    Indeed: 'bg-sky-100 text-sky-700',
    Toptal: 'bg-cyan-100 text-cyan-700',
    Kariyer: 'bg-rose-100 text-rose-700',
    'Kariyer.net': 'bg-rose-100 text-rose-700',
    Glassdoor: 'bg-lime-100 text-lime-700',
    Fiverr: 'bg-orange-100 text-orange-700',
    'Remote OK': 'bg-amber-100 text-amber-700',
    RemoteOK: 'bg-amber-100 text-amber-700',
    WeWorkRemotely: 'bg-fuchsia-100 text-fuchsia-700',
    WWR: 'bg-fuchsia-100 text-fuchsia-700',
    Wellfound: 'bg-purple-100 text-purple-700',
    PeoplePerHour: 'bg-teal-100 text-teal-700',
    PPH: 'bg-teal-100 text-teal-700',
    Guru: 'bg-pink-100 text-pink-700',
    Dribbble: 'bg-red-100 text-red-700',
    Behance: 'bg-blue-100 text-blue-700',
    Remotive: 'bg-cyan-100 text-cyan-700',
    FlexJobs: 'bg-green-100 text-green-700',
    Hired: 'bg-slate-100 text-slate-700',
    Greenhouse: 'bg-emerald-100 text-emerald-700',
    Lever: 'bg-zinc-100 text-zinc-700',
    Bionluk: 'bg-yellow-100 text-yellow-700',
};

const containerVariants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -16 },
};

const LiveJobFeed = (): JSX.Element => {
    // Havuzu ufak bir karışım ile başlat
    const pool = useMemo(() => {
        const clone = [...SEED_ITEMS];
        for (let i = clone.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [clone[i], clone[j]] = [clone[j], clone[i]];
        }
        return clone;
    }, []);
    const [items, setItems] = useState<FeedItem[]>(pool.slice(0, 4));
    const [cursor, setCursor] = useState<number>(4);

    useEffect(() => {
        const interval = setInterval(() => {
            const next = pool[cursor % pool.length];
            setItems(prev => {
                const updated = [...prev, { ...next, id: Date.now() }];
                // ekranda en fazla 8 kart tut
                if (updated.length > 8) {
                    updated.shift();
                }
                return updated;
            });
            setCursor(c => (c + 1) % pool.length);
        }, 1300);
        return () => clearInterval(interval);
    }, [cursor, pool]);

    return (
        <section className="pt-6 md:pt-8 pb-10 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl md:text-2xl font-extrabold text-gray-900">
                        En son eklenen işler
                    </h3>
                    <div className="hidden sm:flex items-center text-sm text-gray-500">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                        Gerçek zamanlı örnek akış
                    </div>
                </div>
                <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
                    <div className="divide-y divide-gray-100 max-h-[480px] overflow-hidden">
                        <AnimatePresence initial={false}>
                            {items.map((item) => (
                                <motion.div
                                    key={item.id}
                                    variants={itemVariants}
                                    initial="hidden"
                                    animate="show"
                                    exit="exit"
                                    layout
                                    className="p-4 md:p-5 flex items-center justify-between"
                                >
                                    <div className="min-w-0">
                                        <div className="flex items-center space-x-2">
                                            <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${badgeClassBySource[item.source] || 'bg-gray-100 text-gray-700'}`}>
                                                {item.platform}
                                            </span>
                                            {item.type && (
                                                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-50 text-gray-700 border border-gray-200">
                                                    {item.type}
                                                </span>
                                            )}
                                            {item.match && (
                                                <span className="text-xs px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-100">
                                                    %{item.match} eşleşme
                                                </span>
                                            )}
                                        </div>
                                        <p className="mt-1 text-sm md:text-base font-semibold text-gray-900 truncate">
                                            {item.company} — {item.role}
                                        </p>
                                        <p className="text-xs text-gray-500">Yeni ilan eklendi</p>
                                    </div>
                                    <div className="ml-4 shrink-0">
                                        <span className="text-xs font-medium text-gray-400">şimdi</span>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LiveJobFeed;


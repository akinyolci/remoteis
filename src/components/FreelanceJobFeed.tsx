import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

type FeedItem = {
  id: number;
  platform: string;
  source: string;
  role: string;
  company: string;
  type?: 'Proje' | 'Kısa İş' | 'Sözleşmeli';
  budget?: string; // opsiyonel bütçe/günlük
};

const SEED_ITEMS: FeedItem[] = [
  // Upwork
  { id: 1, platform: 'Upwork', source: 'Upwork', role: 'Next.js Landing Page', company: 'GrowthStudio', type: 'Proje', budget: '$800' },
  { id: 2, platform: 'Upwork', source: 'Upwork', role: 'Shopify Tema Düzenleme', company: 'Ecom Buzz', type: 'Kısa İş', budget: '$250' },
  { id: 3, platform: 'Upwork', source: 'Upwork', role: 'Figma -> React Dönüşümü', company: 'SaaSify', type: 'Proje', budget: '$1.5k' },
  // Fiverr
  { id: 4, platform: 'Fiverr', source: 'Fiverr', role: 'Logo & UI Kit', company: 'Startup Seed', type: 'Proje', budget: '$180' },
  { id: 5, platform: 'Fiverr', source: 'Fiverr', role: 'WordPress Hız Optimizasyonu', company: 'Local Biz', type: 'Kısa İş', budget: '$120' },
  // Bionluk (TR)
  { id: 6, platform: 'Bionluk', source: 'Bionluk', role: 'Kurumsal Broşür Tasarımı', company: 'Ajans X', type: 'Proje', budget: '₺3.500' },
  { id: 7, platform: 'Bionluk', source: 'Bionluk', role: 'React Hata Düzeltme', company: 'Yerel Girişim', type: 'Kısa İş', budget: '₺1.200' },
  // Freelancer
  { id: 8, platform: 'Freelancer', source: 'Freelancer', role: 'Stripe Checkout Entegrasyonu', company: 'Course App', type: 'Proje', budget: '$400' },
  { id: 9, platform: 'Freelancer', source: 'Freelancer', role: 'Landing Page Optimize', company: 'AdTech Co', type: 'Proje', budget: '$600' },
  // PeoplePerHour
  { id: 10, platform: 'PPH', source: 'PeoplePerHour', role: 'SEO Teknik Denetim', company: 'Blog Inc', type: 'Proje', budget: '£180' },
  // Guru
  { id: 11, platform: 'Guru', source: 'Guru', role: 'API Entegrasyonu (Node)', company: 'ERP Tools', type: 'Proje', budget: '$900' },
  // Dribbble / Behance (tasarım gig)
  { id: 12, platform: 'Dribbble', source: 'Dribbble', role: 'SaaS Dashboard UI', company: 'Data SaaS', type: 'Proje', budget: '$1.2k' },
  { id: 13, platform: 'Behance', source: 'Behance', role: 'Dashboard UI Tasarımı', company: 'FinOps', type: 'Proje', budget: '$950' },
  // Sahibinden (TR freelance/ilan)
  { id: 14, platform: 'Sahibinden', source: 'Sahibinden', role: 'E-Ticaret Ürün Girişi (Part-Time)', company: 'MağazaPlus', type: 'Kısa İş', budget: '₺300/gün' },
  { id: 15, platform: 'Sahibinden', source: 'Sahibinden', role: 'Sosyal Medya İçerik Üretimi', company: 'Kafe Zinciri', type: 'Sözleşmeli', budget: '₺8.000/ay' },
];

const badgeClassBySource: Record<string, string> = {
  Upwork: 'bg-emerald-100 text-emerald-700',
  Fiverr: 'bg-orange-100 text-orange-700',
  Bionluk: 'bg-yellow-100 text-yellow-700',
  Freelancer: 'bg-indigo-100 text-indigo-700',
  PeoplePerHour: 'bg-teal-100 text-teal-700',
  PPH: 'bg-teal-100 text-teal-700',
  Guru: 'bg-pink-100 text-pink-700',
  Dribbble: 'bg-red-100 text-red-700',
  Behance: 'bg-blue-100 text-blue-700',
  Sahibinden: 'bg-amber-100 text-amber-700',
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
};

const FreelanceJobFeed = (): JSX.Element => {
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
      setItems((prev) => {
        const updated = [...prev, { ...next, id: Date.now() }];
        if (updated.length > 8) updated.shift();
        return updated;
      });
      setCursor((c) => (c + 1) % pool.length);
    }, 1400);
    return () => clearInterval(interval);
  }, [cursor, pool]);

  return (
    <section className="pt-6 md:pt-8 pb-10 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl md:text-2xl font-extrabold text-gray-900">
            En son eklenen freelance işler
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
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                          badgeClassBySource[item.source] || 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {item.platform}
                      </span>
                      {item.type && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-50 text-gray-700 border border-gray-200">
                          {item.type}
                        </span>
                      )}
                      {item.budget && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-100">
                          {item.budget}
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

export default FreelanceJobFeed;


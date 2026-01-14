import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const IllustrationOne = () => (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-rose-50 to-white relative overflow-hidden">
        <div className="w-full max-w-[280px] bg-white rounded-2xl shadow-xl shadow-rose-500/10 p-4 border border-rose-100/50">
            <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 mb-4 border border-gray-100">
                <div className="w-5 h-5 text-gray-400">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
                <span className="text-gray-400 font-medium text-sm">İş ara...</span>
            </div>
            <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded-full shadow-lg shadow-primary/20">Uzaktan</span>
                <span className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full">Hibrit</span>
                <span className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full">Yazılım</span>
                <span className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full">Tasarım</span>
            </div>
        </div>
        <div className="absolute bottom-4 right-4 animate-bounce">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <div className="w-5 h-5 text-primary">
                    <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2z" /></svg>
                </div>
            </div>
        </div>
    </div>
);

const IllustrationTwo = () => (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-teal-50 to-white relative overflow-hidden">
        <div className="w-full max-w-[280px] bg-white rounded-3xl shadow-2xl shadow-teal-500/10 p-6 border border-teal-100 relative">
            <div className="absolute -top-6 -right-6 w-16 h-16 bg-secondary rounded-full flex items-center justify-center shadow-lg shadow-secondary/30 ring-4 ring-white">
                <div className="w-8 h-8 text-white">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M5 13l4 4L19 7" /></svg>
                </div>
            </div>
            <div className="space-y-4">
                <div className="h-6 w-3/4 bg-gray-900/5 rounded-lg animate-pulse"></div>
                <div className="space-y-2">
                    <div className="h-3 w-full bg-gray-900/5 rounded-full"></div>
                    <div className="h-3 w-5/6 bg-gray-900/5 rounded-full"></div>
                    <div className="h-3 w-4/6 bg-gray-900/5 rounded-full"></div>
                </div>
                <div className="pt-4 flex gap-2">
                    <div className="h-4 w-16 bg-teal-100 rounded-full"></div>
                    <div className="h-4 w-16 bg-rose-100 rounded-full"></div>
                </div>
            </div>
            <div className="mt-6 text-sm font-bold text-gray-900">Kıdemli Yazılım Geliştirici</div>
        </div>
    </div>
);

const IllustrationThree = () => (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-teal-50 to-white relative overflow-hidden">
        <div className="w-full max-w-[280px] space-y-3">
            {[1, 2, 3].map((i) => (
                <div key={i} className={`p-4 rounded-2xl border transition-all duration-500 ${i === 2 ? 'bg-white border-secondary shadow-xl shadow-secondary/10 scale-105 z-10' : 'bg-white/60 border-gray-100 opacity-60'}`}>
                    <div className="flex items-center justify-between mb-2">
                        <div className={`h-3 rounded-full ${i === 2 ? 'bg-primary' : 'bg-gray-200'} w-1/3`}></div>
                        {i === 2 && <span className="text-[10px] font-bold text-secondary uppercase bg-secondary/10 px-2 py-0.5 rounded-full ring-1 ring-secondary/20">En İyi Eşleşme</span>}
                    </div>
                    <div className="space-y-1.5">
                        <div className="h-2 bg-gray-100 rounded-full w-full"></div>
                        <div className="h-2 bg-gray-100 rounded-full w-5/6"></div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const Features = (): JSX.Element => {
    const { t } = useTranslation();

    const features = [
        {
            illustration: <IllustrationOne />,
            title: t('features.items.search.title'),
            description: t('features.items.search.desc')
        },
        {
            illustration: <IllustrationTwo />,
            title: t('features.items.filter.title'),
            description: t('features.items.filter.desc')
        },
        {
            illustration: <IllustrationThree />,
            title: t('features.items.recommend.title'),
            description: t('features.items.recommend.desc')
        },
    ];

    return (
        <section id="nasil-calisir" className="py-24 bg-white scroll-mt-20">
            <div id="ozellikler" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
                <div className="text-center mb-16 px-4">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
                        {t('features.title')}
                    </h2>
                    <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
                        {t('features.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex flex-col group"
                        >
                            <div className="aspect-[4/3] rounded-3xl overflow-hidden mb-8 border border-gray-100 group-hover:shadow-xl group-hover:shadow-primary/5 transition-all duration-500">
                                {feature.illustration}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-gray-500 leading-relaxed text-lg">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Features;


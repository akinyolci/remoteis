import React from 'react';
import { Check, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Pricing = (): JSX.Element => {
    const { t } = useTranslation();

    const plans = [
        {
            name: t('pricing.free.name'),
            price: "0",
            period: "/mo",
            description: t('pricing.free.desc'),
            features: t('pricing.free.features', { returnObjects: true }) as string[],
            cta: t('pricing.free.cta'),
            popular: false,
        },
        {
            name: t('pricing.starter.name'),
            price: "99,99",
            period: "/mo",
            description: t('pricing.starter.desc'),
            features: t('pricing.starter.features', { returnObjects: true }) as string[],
            cta: t('pricing.starter.cta'),
            popular: true,
        },
        {
            name: t('pricing.pro.name'),
            price: "199,99",
            period: "/mo",
            description: t('pricing.pro.desc'),
            features: t('pricing.pro.features', { returnObjects: true }) as string[],
            cta: t('pricing.pro.cta'),
            popular: false,
        },
    ];

    return (
        <section id="fiyatlandirma" className="py-24 bg-white scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                        {t('pricing.title')}
                    </h2>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        {t('pricing.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative rounded-2xl p-8 border ${plan.popular
                                ? 'border-primary shadow-xl scale-105 z-10'
                                : 'border-gray-200 hover:border-gray-300 transition-colors'
                                } flex flex-col`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                                    {t('pricing.popular')}
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{plan.name}</h3>
                                <p className="text-gray-500 text-sm mb-4">{plan.description}</p>
                                <div className="flex items-baseline">
                                    <span className="text-4xl font-extrabold text-gray-900">₺{plan.price}</span>
                                    <span className="text-gray-500 ml-1">{plan.period}</span>
                                </div>
                            </div>

                            <ul className="space-y-4 mb-8 flex-grow">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start">
                                        <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                                        <span className="text-gray-600 text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                to="/signup"
                                className={`w-full py-3 px-6 rounded-xl font-bold text-center transition-colors ${plan.popular
                                    ? 'bg-primary text-white hover:bg-red-500'
                                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                                    }`}
                            >
                                {plan.cta}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-12 flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 text-sm text-gray-500">
                <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    {t('hero.noCreditCard')}
                </div>
                <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    {t('hero.freeTrial')}
                </div>
                <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    {t('hero.cancelAnytime')}
                </div>
            </div>

        </section >
    );
};

export default Pricing;


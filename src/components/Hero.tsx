import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Hero = (): JSX.Element => {
    const { t } = useTranslation();

    return (
        <section className="relative pt-20 pb-20 md:pb-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
                        {t('hero.titleStart')} <br className="hidden md:block" />
                        {t('hero.titleMiddle')} <span className="text-primary">{t('hero.titleEnd')}</span>
                    </h1>
                    <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto mb-10">
                        {t('hero.subtitle')}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-col sm:flex-row justify-center items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-4"
                >
                    <div className="flex flex-col items-center">
                        <Link
                            to="/signup"
                            className="w-full sm:w-auto px-8 py-4 border border-transparent bg-primary text-white text-lg font-bold rounded-xl shadow-lg hover:bg-red-500 hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center"
                        >
                            {t('hero.ctaGoogle')}
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                        <span className="text-xs text-gray-500 mt-2">{t('hero.noCreditCard')}</span>
                    </div>
                    <Link
                        to="#nasil-calisir"
                        className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 text-lg font-bold rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center justify-center"
                    >
                        {t('hero.ctaHowItWorks')}
                    </Link>
                </motion.div>



            </div>

            {/* Abstract Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-50 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-teal-50 rounded-full blur-3xl opacity-50"></div>
            </div>
        </section>
    );
};

export default Hero;


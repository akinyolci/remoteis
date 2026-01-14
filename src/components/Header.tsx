import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Header = (): JSX.Element => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { t, i18n } = useTranslation();
    const hasEN = i18n.hasResourceBundle('en', 'translation');

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'tr' : 'en';
        i18n.changeLanguage(newLang);
    }

    const navLinks = [
        { name: t('header.howItWorks'), href: '/#nasil-calisir' },
        { name: t('header.features'), href: '/#ozellikler' },
        { name: t('header.pricing'), href: '/#fiyatlandirma' },
        { name: t('header.faq'), href: '/#sss' },
        { name: t('header.testimonials'), href: '/#referanslar' }, // Added testimonials link
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <img
                            src="/images/logo-remoteis.svg"
                            alt="remoteis.co"
                            className="h-10 md:h-12 w-auto object-contain"
                            onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/logo-remoteis.png' }}
                            loading="eager"
                        />
                        <span className="sr-only">remoteis.co</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8 items-center">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className="text-gray-600 hover:text-primary font-medium transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        {hasEN && (
                            <button onClick={toggleLanguage} className="flex items-center text-gray-500 hover:text-primary ml-4">
                                <Globe className="h-4 w-4 mr-1" />
                                <span className="text-sm font-medium uppercase">{i18n.language}</span>
                            </button>
                        )}
                    </nav>

                    {/* Desktop Auth Buttons */}
                    <div className="hidden md:flex items-center space-x-4">
                        <Link to="/login" className="text-gray-600 hover:text-primary font-medium">
                            {t('header.login')}
                        </Link>
                        <Link
                            to="/signup"
                            className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-red-500 transition-colors shadow-sm hover:shadow-md"
                        >
                            {t('header.signup')}
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        {hasEN && (
                            <button onClick={toggleLanguage} className="mr-4 text-gray-500 hover:text-primary">
                                <span className="text-sm font-bold uppercase">{i18n.language}</span>
                            </button>
                        )}
                        <button
                            onClick={toggleMenu}
                            className="text-gray-600 hover:text-primary focus:outline-none"
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary hover:bg-red-50 rounded-md"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-4 space-y-2">
                                <Link
                                    to="/login"
                                    className="block w-full text-center px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {t('header.login')}
                                </Link>
                                <Link
                                    to="/signup"
                                    className="block w-full text-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-500 font-medium"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {t('header.signup')}
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;


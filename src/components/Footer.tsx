import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Instagram } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Footer = (): JSX.Element => {
    const { t } = useTranslation();

    return (
        <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center space-x-2 mb-4">
                            <img
                                src="/images/logo-remoteis.svg"
                                alt="remoteis.co"
                                className="h-8 md:h-9 w-auto object-contain"
                                onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/logo-remoteis.png' }}
                                loading="eager"
                            />
                            <span className="sr-only">remoteis.co</span>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            {t('footer.desc')}
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">{t('footer.product')}</h3>
                        <ul className="space-y-3">
                            <li><Link to="/#ozellikler" className="text-gray-500 hover:text-primary text-sm">{t('header.features')}</Link></li>
                            <li><Link to="/#fiyatlandirma" className="text-gray-500 hover:text-primary text-sm">{t('header.pricing')}</Link></li>
                            <li><Link to="/#referanslar" className="text-gray-500 hover:text-primary text-sm">{t('testimonials.title')}</Link></li>
                            <li><Link to="/#sss" className="text-gray-500 hover:text-primary text-sm">{t('header.faq')}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">{t('footer.support')}</h3>
                        <ul className="space-y-3">
                            <li><Link to="/help-center" className="text-gray-500 hover:text-primary text-sm">{t('footer.helpCenter')}</Link></li>
                            <li><Link to="/terms" className="text-gray-500 hover:text-primary text-sm">{t('footer.terms')}</Link></li>
                            <li><Link to="/privacy" className="text-gray-500 hover:text-primary text-sm">{t('footer.privacy')}</Link></li>
                            <li><Link to="/contact" className="text-gray-500 hover:text-primary text-sm">{t('footer.contact')}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Kategoriler</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link to="/uzaktan-is-ilanlari" className="text-gray-500 hover:text-primary text-sm">
                                    Uzaktan İş İlanları
                                </Link>
                            </li>
                            <li>
                                <Link to="/freelance-is-ilanlari" className="text-gray-500 hover:text-primary text-sm">
                                    Freelance İş İlanları
                                </Link>
                            </li>
                            <li>
                                <Link to="/online-is-ilanlari" className="text-gray-500 hover:text-primary text-sm">
                                    Online İş İlanları
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center bg-gray-50">
                    <p className="text-sm text-gray-400">
                        &copy; {new Date().getFullYear()} remoteis.co. {t('footer.rights')}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;


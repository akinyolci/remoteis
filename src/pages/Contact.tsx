import React from 'react';
import LandingLayout from '../layouts/LandingLayout';
import { useTranslation } from 'react-i18next';

const Contact = (): JSX.Element => {
    const { t } = useTranslation();
    return (
        <LandingLayout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">{t('pages.contact.title', 'İletişim')}</h1>
                <p className="text-lg text-gray-600">
                    {t('pages.contact.content', 'Bizimle iletişime geçin.')}
                </p>
                <div className="mt-8">
                    <p>Email: support@remoteis.co</p>
                </div>
            </div>
        </LandingLayout>
    );
};

export default Contact;


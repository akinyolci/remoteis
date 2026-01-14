import React from 'react';
import LandingLayout from '../layouts/LandingLayout';
import { useTranslation } from 'react-i18next';

const Support = (): JSX.Element => {
    const { t } = useTranslation();
    return (
        <LandingLayout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">{t('pages.support.title', 'Destek')}</h1>
                <p className="text-lg text-gray-600">
                    {t('pages.support.content', 'Size nasıl yardımcı olabiliriz?')}
                </p>
                {/* Add support content here */}
            </div>
        </LandingLayout>
    );
};

export default Support;


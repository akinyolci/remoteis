import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { Check, CreditCard, AlertTriangle } from 'lucide-react';
import { useTranslation, Trans } from 'react-i18next';

const Membership = (): JSX.Element => {
    const { t } = useTranslation();

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">{t('dashboard.membership.title')}</h1>
                <p className="text-gray-500">{t('dashboard.membership.subtitle')}</p>
            </div>

            <div className="bg-white shadow rounded-lg overflow-hidden mb-8">
                <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">{t('dashboard.membership.currentPlan')}</h3>
                    <div className="mt-2 max-w-xl text-sm text-gray-500">
                        <p>
                            <Trans i18nKey="dashboard.membership.planText" values={{ plan: 'Starter Plan' }}>
                                You are currently on the <span className="font-bold text-gray-900">Starter Plan</span>.
                            </Trans>
                        </p>
                    </div>
                    <div className="mt-5">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                            {t('dashboard.membership.active')}
                        </span>
                        <span className="ml-2 text-sm text-gray-500">{t('dashboard.membership.renews', { date: 'Feb 5, 2026' })}</span>
                    </div>
                    <div className="mt-6 flex space-x-4">
                        <button type="button" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                            {t('dashboard.membership.upgrade')}
                        </button>
                        <button type="button" className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                            {t('dashboard.membership.change')}
                        </button>
                    </div>
                </div>
            </div>

            <div className="bg-white shadow rounded-lg overflow-hidden">
                <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 text-red-600 flex items-center">
                        <AlertTriangle className="h-5 w-5 mr-2" />
                        {t('dashboard.membership.danger')}
                    </h3>
                    <div className="mt-2 text-sm text-gray-500">
                        <p>{t('dashboard.membership.dangerText')}</p>
                    </div>
                    <div className="mt-4">
                        <button type="button" className="inline-flex items-center px-4 py-2 border border-red-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                            {t('dashboard.membership.cancel')}
                        </button>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Membership;


import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useTranslation } from 'react-i18next';

const Settings = (): JSX.Element => {
    const { t } = useTranslation();

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">{t('dashboard.settings.title')}</h1>
                <p className="text-gray-500">{t('dashboard.settings.subtitle')}</p>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">{t('dashboard.settings.notifications')}</h2>
                <div className="space-y-4">
                    <div className="flex items-start">
                        <div className="flex items-center h-5">
                            <input id="email_notifications" name="email_notifications" type="checkbox" defaultChecked className="focus:ring-primary h-4 w-4 text-primary border-gray-300 rounded" />
                        </div>
                        <div className="ml-3 text-sm">
                            <label htmlFor="email_notifications" className="font-medium text-gray-700">{t('dashboard.settings.email.title')}</label>
                            <p className="text-gray-500">{t('dashboard.settings.email.desc')}</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <div className="flex items-center h-5">
                            <input id="whatsapp_notifications" name="whatsapp_notifications" type="checkbox" className="focus:ring-primary h-4 w-4 text-primary border-gray-300 rounded" />
                        </div>
                        <div className="ml-3 text-sm">
                            <label htmlFor="whatsapp_notifications" className="font-medium text-gray-700">{t('dashboard.settings.whatsapp.title')}</label>
                            <p className="text-gray-500">{t('dashboard.settings.whatsapp.desc')}</p>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}

export default Settings;


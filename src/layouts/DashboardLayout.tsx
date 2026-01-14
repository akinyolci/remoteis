import React, { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Bell, User, Settings, LogOut, Home } from 'lucide-react';
import { useTranslation } from 'react-i18next';

type DashboardLayoutProps = {
    children: ReactNode;
};

const DashboardLayout = ({ children }: DashboardLayoutProps): JSX.Element => {
    const location = useLocation();
    const { t } = useTranslation();

    const navigation = [
        { name: t('dashboard.nav.alerts'), href: '/dashboard', icon: Home },
        { name: t('dashboard.nav.membership'), href: '/dashboard/membership', icon: User },
        { name: t('dashboard.nav.settings'), href: '/dashboard/settings', icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar */}
            <div className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 fixed h-full">
                <div className="flex items-center justify-center h-16 border-b border-gray-200">
                    <Link to="/" className="flex items-center space-x-2">
                        <Briefcase className="h-8 w-8 text-primary" />
                        <span className="text-xl font-bold text-primary tracking-tight">remoteis.co</span>
                    </Link>
                </div>

                <div className="flex-1 flex flex-col overflow-y-auto pt-5 pb-4">
                    <nav className="mt-5 flex-1 px-2 space-y-1">
                        {navigation.map((item) => {
                            const isActive = location.pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    to={item.href}
                                    className={`group flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${isActive
                                        ? 'bg-red-50 text-primary'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                >
                                    <item.icon
                                        className={`mr-3 h-5 w-5 ${isActive ? 'text-primary' : 'text-gray-400 group-hover:text-gray-500'
                                            }`}
                                    />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
                    <div className="flex-shrink-0 w-full group block">
                        <div className="flex items-center">
                            <div>
                                <img
                                    className="inline-block h-9 w-9 rounded-full"
                                    src="https://randomuser.me/api/portraits/men/32.jpg"
                                    alt=""
                                />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                                    Michael Chen
                                </p>
                                <p className="text-xs font-medium text-gray-500 group-hover:text-gray-700">
                                    {t('dashboard.nav.viewProfile')}
                                </p>
                            </div>
                            <Link to="/" className="ml-auto text-gray-400 hover:text-gray-600">
                                <LogOut className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 md:ml-64 flex flex-col min-w-0 overflow-hidden">
                {/* Mobile Header (simplified) */}
                <div className="md:hidden bg-white border-b border-gray-200 p-4 flex justify-between items-center">
                    <Link to="/" className="flex items-center space-x-2">
                        <Briefcase className="h-6 w-6 text-primary" />
                        <span className="text-lg font-bold text-primary">remoteis.co</span>
                    </Link>
                    <button className="text-gray-500">
                        <User className="h-6 w-6" />
                    </button>
                </div>

                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;


import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Login = (): JSX.Element => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const handleLogin = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        // Simulate login
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <Link to="/" className="flex justify-center items-center space-x-2 mb-6 text-gray-400 hover:text-gray-600">
                    <ArrowLeft className="h-5 w-5" />
                    <span>{t('auth.backToHome')}</span>
                </Link>
                <img
                    src="/images/logo-remoteis.svg"
                    alt="remoteis.co"
                    className="mx-auto h-12 md:h-14 w-auto object-contain"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/logo-remoteis.png' }}
                    loading="eager"
                />
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    {t('auth.login.title')}
                </h2>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                    <div>
                        <button
                            onClick={handleLogin}
                            className="w-full flex justify-center py-3 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            <img
                                className="h-5 w-5 mr-2"
                                src="https://www.svgrepo.com/show/475656/google-color.svg"
                                alt="Google logo"
                            />
                            {t('auth.login.google')}
                        </button>
                    </div>


                </div>
            </div>
        </div>
    );
};

export default Login;


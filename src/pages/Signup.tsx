import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, ChevronRight, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const Signup = (): JSX.Element => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [step, setStep] = useState<number>(1);
    const [formData, setFormData] = useState<any>({
        workModes: [] as string[],
        jobAreas: [] as string[],
        location: '',
        notificationMethod: '',
        email: '',
        whatsapp: '',
        whatsappPermission: true
    });

    const totalSteps = 4; // Displayed steps

    const handleNext = () => {
        setStep(prev => prev + 1);
    };

    const handleBack = () => {
        setStep(prev => prev - 1);
    };

    const toggleOption = (field: string, value: string, multi = false) => {
        setFormData((prev: any) => {
            if (multi) {
                const list = prev[field] as string[];
                return {
                    ...prev,
                    [field]: list.includes(value)
                        ? list.filter((item: string) => item !== value)
                        : [...list, value]
                };
            } else {
                return { ...prev, [field]: value };
            }
        });
    };

    const handleStep5Submit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStep(6);
    };

    const handleFinalAuth = (provider: 'google' | 'email') => {
        // Here you would integrate actual auth
        console.log('Final Auth Provider:', provider);
        console.log('Final Form Data:', formData);

        if (provider === 'email') {
            alert(`Magic link sent to ${formData.email} !(Simulation)`);
        }

        navigate('/dashboard');
    };

    const progressPercentage = Math.min((step / 5) * 100, 100);

    const renderStep1 = () => (
        <div className="space-y-4">
            {['remote', 'hybrid', 'onsite', 'freelance'].map((mode) => (
                <button
                    key={mode}
                    onClick={() => toggleOption('workModes', mode, true)}
                    className={`w-full p-4 rounded-xl border-2 text-left flex items-center justify-between transition-all ${formData.workModes.includes(mode)
                            ? 'border-primary bg-red-50 text-gray-900'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-600'
                        }`}
                >
                    <span className="font-semibold text-lg">{t(`onboarding.step1.options.${mode}`)}</span>
                    {formData.workModes.includes(mode) && <Check className="h-6 w-6 text-primary" />}
                </button>
            ))}
        </div>
    );

    const renderStep2 = () => (
        <div className="grid grid-cols-1 gap-3">
            {['developer', 'design', 'uiux', 'marketing', 'content', 'video', 'other'].map((area) => (
                <button
                    key={area}
                    onClick={() => toggleOption('jobAreas', area, true)}
                    className={`w-full p-4 rounded-xl border-2 text-left flex items-center justify-between transition-all ${formData.jobAreas.includes(area)
                            ? 'border-primary bg-red-50 text-gray-900'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-600'
                        }`}
                >
                    <span className="font-medium text-lg">{t(`onboarding.step2.options.${area}`)}</span>
                    {formData.jobAreas.includes(area) && <Check className="h-5 w-5 text-primary" />}
                </button>
            ))}
        </div>
    );

    const renderStep3 = () => (
        <div className="space-y-4">
            {['turkey', 'global', 'any'].map((loc) => (
                <button
                    key={loc}
                    onClick={() => toggleOption('location', loc)}
                    className={`w-full p-4 rounded-xl border-2 text-left flex items-center justify-between transition-all ${formData.location === loc
                            ? 'border-primary bg-red-50 text-gray-900'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-600'
                        }`}
                >
                    <span className="font-medium text-lg">{t(`onboarding.step3.options.${loc}`)}</span>
                    {formData.location === loc && <Check className="h-6 w-6 text-primary" />}
                </button>
            ))}
        </div>
    );

    const renderStep4 = () => (
        <div className="space-y-4">
            {['email', 'whatsapp', 'both'].map((method) => (
                <button
                    key={method}
                    onClick={() => toggleOption('notificationMethod', method)}
                    className={`w-full p-4 rounded-xl border-2 text-left flex items-center justify-between transition-all ${formData.notificationMethod === method
                            ? 'border-primary bg-red-50 text-gray-900'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-600'
                        }`}
                >
                    <span className="font-medium text-lg">{t(`onboarding.step4.options.${method}`)}</span>
                    {formData.notificationMethod === method && <Check className="h-6 w-6 text-primary" />}
                </button>
            ))}
        </div>
    );

    const renderStep5 = () => (
        <form onSubmit={handleStep5Submit} className="space-y-6">
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    {t('onboarding.step5.emailLabel')}
                </label>
                <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((prev: any) => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-lg"
                    placeholder="ornek@sirket.com"
                />
            </div>
            <div>
                <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700 mb-1">
                    {t('onboarding.step5.whatsappLabel')}
                </label>
                <input
                    type="tel"
                    id="whatsapp"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData((prev: any) => ({ ...prev, whatsapp: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-lg"
                    placeholder="+90 555 555 55 55"
                />
            </div>
            <button
                type="submit"
                className="w-full py-4 bg-primary text-white text-xl font-bold rounded-xl shadow-lg hover:bg-red-500 hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center"
            >
                {t('onboarding.step5.submit')}
            </button>
        </form>
    );

    const renderStep6 = () => (
        <div className="space-y-6">

            <button
                onClick={() => handleFinalAuth('google')}
                className="w-full relative flex items-center justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-lg font-bold text-gray-700 bg-white hover:bg-gray-50 border-gray-200 transition-all"
            >
                <img
                    className="h-6 w-6 mr-3"
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    alt="Google logo"
                />
                {t('onboarding.step6.google')}

                <span className="absolute -top-3 -right-3 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {t('onboarding.step6.recommended')}
                </span>
            </button>

            <button
                onClick={() => handleFinalAuth('email')}
                className="w-full flex items-center justify-center py-4 px-4 border-2 border-gray-100 rounded-xl text-lg font-medium text-gray-600 bg-transparent hover:bg-gray-50 hover:border-gray-200 transition-all"
            >
                <Mail className="h-6 w-6 mr-3 text-gray-400" />
                {t('onboarding.step6.email')}
            </button>

            <div className="flex items-center space-x-3 pt-2">
                <input
                    id="whatsapp-permission"
                    type="checkbox"
                    checked={formData.whatsappPermission}
                    onChange={(e) => setFormData((prev: any) => ({ ...prev, whatsappPermission: e.target.checked }))}
                    className="h-5 w-5 text-primary focus:ring-primary border-gray-300 rounded cursor-pointer"
                />
                <label htmlFor="whatsapp-permission" className="text-sm text-gray-600 cursor-pointer select-none leading-tight">
                    {t('onboarding.step6.whatsappPermission')}
                </label>
            </div>

            <p className="text-xs text-center text-gray-400 mt-6 pt-4 border-t border-gray-100">
                {t('onboarding.step6.trust')}
            </p>
        </div>
    );

    const canProceed = () => {
        switch (step) {
            case 1: return formData.workModes.length > 0;
            case 2: return formData.jobAreas.length > 0;
            case 3: return formData.location !== '';
            case 4: return formData.notificationMethod !== '';
            default: return true;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
            <div className="sm:mx-auto sm:w-full sm:max-w-xl">
                <div className="bg-white py-8 px-4 shadow-xl sm:rounded-2xl sm:px-10 overflow-hidden relative">

                    {/* Header with Progress - Hide on Step 6 */}
                    {step <= 5 && (
                        <div className="mb-8">
                            <div className="flex items-center justify-between mb-6">
                                {step > 1 ? (
                                    <button onClick={handleBack} className="text-gray-400 hover:text-gray-600 transition-colors">
                                        <ArrowLeft className="h-6 w-6" />
                                    </button>
                                ) : (
                                    <Link to="/" className="text-gray-400 hover:text-gray-600 transition-colors">
                                        <ArrowLeft className="h-6 w-6" />
                                    </Link>
                                )}
                                <span className="text-sm font-medium text-gray-500">
                                    {step < 5 ? t('onboarding.stepIndicator', { current: step, total: totalSteps }) : ''}
                                </span>
                                <div className="w-6"></div> {/* Spacer for alignment */}
                            </div>

                            {/* Progress Bar */}
                            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-primary"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progressPercentage}% ` }}
                                    transition={{ duration: 0.5, ease: "easeInOut" }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Step Content */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="mb-8 text-center sm:text-left">
                                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
                                    {t(`onboarding.step${step}.title`)}
                                </h1>
                                {t(`onboarding.step${step}.subtitle`) && (
                                    <p className="text-lg text-gray-500">
                                        {t(`onboarding.step${step}.subtitle`)}
                                    </p>
                                )}
                            </div>

                            {step === 1 && renderStep1()}
                            {step === 2 && renderStep2()}
                            {step === 3 && renderStep3()}
                            {step === 4 && renderStep4()}
                            {step === 5 && renderStep5()}
                            {step === 6 && renderStep6()}

                            {step < 5 && (
                                <div className="mt-8 flex justify-end">
                                    <button
                                        onClick={handleNext}
                                        disabled={!canProceed()}
                                        className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-bold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed ${canProceed()
                                            ? 'bg-primary hover:bg-red-500 shadow-md hover:shadow-lg'
                                            : 'bg-gray-300'
                                            }`}
                                    >
                                        <span>{t('onboarding.next')}</span>
                                        <ChevronRight className="h-5 w-5" />
                                    </button>
                                </div>
                            )}

                        </motion.div>
                    </AnimatePresence>

                </div>
            </div>
        </div>
    );
};

export default Signup;


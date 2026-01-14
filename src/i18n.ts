import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import translationTR from './locales/tr.json';

const resources = {
    tr: {
        translation: translationTR
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'tr',
        fallbackLng: 'tr',
        interpolation: {
            escapeValue: false
        }
    });

// Sayfa dili (SEO) için html lang'i ayarla
if (typeof document !== 'undefined') {
    document.documentElement.lang = 'tr';
}

export default i18n;


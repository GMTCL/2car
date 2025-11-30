import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en/translation.json';
import th from './locales/th/translation.json';
import zh from './locales/zh/translation.json';
import ru from './locales/ru/translation.json';
import ar from './locales/ar/translation.json';

i18n
    .use(LanguageDetector) // ตรวจจับภาษาจาก localStorage, browser, ฯลฯ
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: en },
            th: { translation: th },
            zh: { translation: zh },
            ru: { translation: ru },
            ar: { translation: ar },
        },
        fallbackLng: 'en', // ถ้าไม่รู้ภาษา ให้ fallback เป็นอังกฤษ

        interpolation: {
            escapeValue: false, // React escape แล้วไม่ต้องทำซ้ำ
        },
    });

export default i18n;

import i18n from "i18next";
import { initReactI18next } from 'react-i18next'
import az from './az.json'
import en from './en.json'

export const languages = [
    { value: 'az', label: 'Azerbaijani' },
    { value: 'en', label: 'English' },
]



const resources = {
    az: {
        translation: az
    },
    en: {
        translation: en
    }
}

i18n.use(initReactI18next).init({
    resources,
    lng: 'az',
    fallbackLng: 'en',
    compatibilityJSON: 'v3',
    interpolation: {
        escapeValue: false,
    },
});

import { initReactI18next } from 'react-i18next'
import { createI18n } from './createI18n'

/** The one instance the app uses; React components read it through useTranslation. */
export const i18n = createI18n()
initReactI18next.init(i18n)

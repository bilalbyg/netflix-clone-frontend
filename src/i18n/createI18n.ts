import { createInstance } from 'i18next'
import en from './locales/en.json'
import fr from './locales/fr.json'
import tr from './locales/tr.json'

const resources = {
  tr: { translation: tr },
  en: { translation: en },
  fr: { translation: fr },
}

type Language = keyof typeof resources

const DEFAULT_LANGUAGE: Language = 'en'
const STORAGE_KEY = 'language'

function isSupported(language: string): language is Language {
  return Object.hasOwn(resources, language)
}

// Browsers that block site data throw on any storage access; the choice is then just not remembered.
function readSavedLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function saveLanguage(language: string) {
  try {
    localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // Nothing to do, see readSavedLanguage.
  }
}

/** The first browser language we have, ignoring the region: fr-CA counts as fr. */
function detectLanguage(): Language {
  const saved = readSavedLanguage()
  if (saved && isSupported(saved)) return saved
  return navigator.languages.map((tag) => tag.split('-')[0]).find(isSupported) ?? DEFAULT_LANGUAGE
}

export function createI18n() {
  const i18n = createInstance()
  // Resources are bundled, so initialise synchronously: no flash of missing text on first render.
  void i18n.init({ lng: detectLanguage(), initAsync: false, resources, interpolation: { escapeValue: false } })
  document.documentElement.lang = i18n.language
  // Registered after init, so only an explicit change is remembered, not the detected language.
  i18n.on('languageChanged', (language) => {
    saveLanguage(language)
    document.documentElement.lang = language
  })
  return i18n
}

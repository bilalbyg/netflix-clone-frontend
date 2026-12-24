import type tr from './locales/tr.json'

// Makes t() accept only keys that exist in tr.json, so a renamed section breaks the build.
declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: typeof tr }
  }
}

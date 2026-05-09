/**
 * i18n Configuration
 *
 * This file sets up internationalization for the application using i18next.
 *
 * HOW TO ADD NEW LANGUAGES:
 * 1. Create a new translation file in /src/locales/{language-code}.json
 * 2. Import the translation file below
 * 3. Add the language code to the supportedLanguages array
 * 4. Add the resource to the resources object
 * 5. Update the LanguageSwitcher component to include the new language option
 *
 * Example for adding Hindi:
 * - Create: /src/locales/hi.json
 * - Import: import hi from '../locales/hi.json';
 * - Add to supportedLanguages: 'hi'
 * - Add to resources: hi: { translation: hi }
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translation files
import en from '../locales/en.json';
import np from '../locales/np.json';
import ja from '../locales/ja.json';

// Define supported languages
export const supportedLanguages = ['en', 'np', 'ja'] as const;
export type SupportedLanguage = typeof supportedLanguages[number];

// Language display names and metadata
export const languageConfig = {
  en: {
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    dir: 'ltr' as const
  },
  np: {
    name: 'Nepali',
    nativeName: 'नेपाली',
    flag: '🇳🇵',
    dir: 'ltr' as const
  },
  ja: {
    name: 'Japanese',
    nativeName: '日本語',
    flag: '🇯🇵',
    dir: 'ltr' as const
  }
};

// Default language fallback
const DEFAULT_LANGUAGE: SupportedLanguage = 'en';

// Custom language detector order
const detectionOptions = {
  order: ['localStorage', 'navigator', 'htmlTag'],
  caches: ['localStorage'],
  lookupLocalStorage: 'i18nextLng',
};

// Initialize i18next
i18n
  .use(LanguageDetector) // Detect user language
  .use(initReactI18next) // Pass i18n instance to react-i18next
  .init({
    resources: {
      en: { translation: en },
      np: { translation: np },
      ja: { translation: ja }
    },
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: supportedLanguages,
    detection: detectionOptions,
    interpolation: {
      escapeValue: false // React already escapes values
    },
    react: {
      useSuspense: false // Disable suspense for better initial load
    }
  });

// Ensure the selected language is one we support
const detectedLang = i18n.language;
if (!supportedLanguages.includes(detectedLang as SupportedLanguage)) {
  i18n.changeLanguage(DEFAULT_LANGUAGE);
}

export default i18n;

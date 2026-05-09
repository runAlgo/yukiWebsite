/**
 * useLanguage Hook
 *
 * A convenient hook for language-related operations.
 * Provides easy access to current language and language switching functionality.
 *
 * Usage:
 * ```tsx
 * const { currentLanguage, changeLanguage, languageInfo } = useLanguage();
 * ```
 */

import { useTranslation } from 'react-i18next';
import { languageConfig, type SupportedLanguage } from '../i18n/config';

export function useLanguage() {
  const { i18n } = useTranslation();

  const currentLanguage = i18n.language as SupportedLanguage;
  const languageInfo = languageConfig[currentLanguage];

  const changeLanguage = async (lang: SupportedLanguage) => {
    await i18n.changeLanguage(lang);
    // Update document direction for RTL support
    document.documentElement.dir = languageConfig[lang].dir;
    // Update HTML lang attribute for SEO and accessibility
    document.documentElement.lang = lang;
  };

  return {
    currentLanguage,
    languageInfo,
    changeLanguage,
    isRTL: languageInfo.dir === 'rtl',
    allLanguages: languageConfig,
  };
}

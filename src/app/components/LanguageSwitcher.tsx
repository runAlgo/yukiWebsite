/**
 * LanguageSwitcher Component
 *
 * A modern dropdown language selector with flags and smooth transitions.
 * Supports English, Nepali, and Japanese with localStorage persistence.
 *
 * Features:
 * - Click outside to close
 * - Keyboard accessible
 * - Smooth transitions
 * - Visual feedback
 * - Mobile responsive
 */

import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, Check } from 'lucide-react';
import { languageConfig, type SupportedLanguage } from '../../i18n/config';

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = async (lang: SupportedLanguage) => {
    await i18n.changeLanguage(lang);
    setIsOpen(false);

    // Update document direction for RTL languages (if needed in future)
    document.documentElement.dir = languageConfig[lang].dir;
  };

  const currentLang = i18n.language as SupportedLanguage;
  const currentConfig = languageConfig[currentLang];

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-background hover:bg-accent transition-all duration-200"
        aria-label={t('language.select')}
        aria-expanded={isOpen}
      >
        <Globe className="w-4 h-4" />
        <span className="hidden sm:inline text-sm">{currentConfig.flag} {currentConfig.nativeName}</span>
        <span className="sm:hidden text-sm">{currentConfig.flag}</span>
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-lg overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-2">
            <div className="text-xs font-medium text-muted-foreground px-3 py-2">
              {t('language.select')}
            </div>

            {/* Language Options */}
            <div className="space-y-1">
              {(Object.keys(languageConfig) as SupportedLanguage[]).map((lang) => {
                const config = languageConfig[lang];
                const isActive = currentLang === lang;

                return (
                  <button
                    key={lang}
                    onClick={() => handleLanguageChange(lang)}
                    className={`
                      w-full flex items-center justify-between px-3 py-2 rounded-md text-sm
                      transition-all duration-200
                      ${isActive
                        ? 'bg-primary/10 text-primary'
                        : 'hover:bg-accent text-foreground'
                      }
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{config.flag}</span>
                      <div className="text-left">
                        <div className="font-medium">{config.nativeName}</div>
                        <div className="text-xs text-muted-foreground">{config.name}</div>
                      </div>
                    </div>
                    {isActive && (
                      <Check className="w-4 h-4 text-primary" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

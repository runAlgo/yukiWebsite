/**
 * SEOHead Component
 *
 * Manages SEO meta tags for multilingual support.
 * Updates language-specific meta tags when language changes.
 *
 * This component should be included in the main App component.
 */

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export function SEOHead() {
  const { i18n, t } = useTranslation();

  useEffect(() => {
    // Update HTML lang attribute for accessibility and SEO
    document.documentElement.lang = i18n.language;

    // Update meta tags
    const setMetaTag = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Set language-specific meta tags
    setMetaTag('description', t('hero.description'));
    setMetaTag('og:title', t('header.title'));
    setMetaTag('og:description', t('hero.description'));

    // Update page title
    document.title = `${t('header.title')} - ${t('header.subtitle')}`;

  }, [i18n.language, t]);

  return null; // This component doesn't render anything
}

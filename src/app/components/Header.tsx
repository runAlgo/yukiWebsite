import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header() {
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="text-2xl">ゆき</div>
            <div>
              <div className="font-medium">{t('header.title')}</div>
              <div className="text-xs text-muted-foreground">{t('header.subtitle')}</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection('home')} className="hover:text-primary transition-colors">
              {t('header.nav.home')}
            </button>
            <button onClick={() => scrollToSection('about')} className="hover:text-primary transition-colors">
              {t('header.nav.about')}
            </button>
            <button onClick={() => scrollToSection('services')} className="hover:text-primary transition-colors">
              {t('header.nav.services')}
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="hover:text-primary transition-colors">
              {t('header.nav.reviews')}
            </button>
            <LanguageSwitcher />
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
            >
              {t('header.nav.contact')}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('home')} className="text-left hover:text-primary transition-colors">
                {t('header.nav.home')}
              </button>
              <button onClick={() => scrollToSection('about')} className="text-left hover:text-primary transition-colors">
                {t('header.nav.about')}
              </button>
              <button onClick={() => scrollToSection('services')} className="text-left hover:text-primary transition-colors">
                {t('header.nav.services')}
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="text-left hover:text-primary transition-colors">
                {t('header.nav.reviews')}
              </button>
              <div className="py-2">
                <LanguageSwitcher />
              </div>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity text-left"
              >
                {t('header.nav.contact')}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

import { useTranslation } from 'react-i18next';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-muted/30 border-t border-border py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="text-2xl">ゆき</div>
            <div>
              <div className="font-medium">{t('header.title')}</div>
              <div className="text-xs text-muted-foreground">{t('header.subtitle')}</div>
            </div>
          </div>

          <div className="text-sm text-muted-foreground text-center md:text-right">
            <p>{t('footer.copyright')}</p>
            <p className="mt-1">{t('footer.tagline')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

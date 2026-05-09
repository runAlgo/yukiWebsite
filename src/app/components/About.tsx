import { useTranslation } from 'react-i18next';
import { Award, BookOpen, Users, Globe } from 'lucide-react';

export function About() {
  const { t } = useTranslation();

  const highlights = [
    {
      icon: Award,
      titleKey: 'about.highlights.jlpt.title',
      descriptionKey: 'about.highlights.jlpt.description'
    },
    {
      icon: BookOpen,
      titleKey: 'about.highlights.courses.title',
      descriptionKey: 'about.highlights.courses.description'
    },
    {
      icon: Users,
      titleKey: 'about.highlights.instructors.title',
      descriptionKey: 'about.highlights.instructors.description'
    },
    {
      icon: Globe,
      titleKey: 'about.highlights.support.title',
      descriptionKey: 'about.highlights.support.description'
    }
  ];

  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4">{t('about.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('about.description')}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="mb-2">{t(item.titleKey)}</h3>
                <p className="text-muted-foreground">{t(item.descriptionKey)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

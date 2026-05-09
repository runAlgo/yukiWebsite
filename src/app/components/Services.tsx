import { useTranslation } from 'react-i18next';
import { GraduationCap, Briefcase, Users, Video } from 'lucide-react';

export function Services() {
  const { t } = useTranslation();

  const services = [
    {
      icon: GraduationCap,
      titleKey: 'services.items.jlpt.title',
      descriptionKey: 'services.items.jlpt.description',
      features: [
        'services.items.jlpt.features.levels',
        'services.items.jlpt.features.mock',
        'services.items.jlpt.features.grammar',
        'services.items.jlpt.features.listening'
      ]
    },
    {
      icon: Briefcase,
      titleKey: 'services.items.study.title',
      descriptionKey: 'services.items.study.description',
      features: [
        'services.items.study.features.selection',
        'services.items.study.features.application',
        'services.items.study.features.visa',
        'services.items.study.features.training'
      ]
    },
    {
      icon: Users,
      titleKey: 'services.items.group.title',
      descriptionKey: 'services.items.group.description',
      features: [
        'services.items.group.features.levels',
        'services.items.group.features.interactive',
        'services.items.group.features.cultural',
        'services.items.group.features.affordable'
      ]
    },
    {
      icon: Video,
      titleKey: 'services.items.business.title',
      descriptionKey: 'services.items.business.description',
      features: [
        'services.items.business.features.etiquette',
        'services.items.business.features.keigo',
        'services.items.business.features.email',
        'services.items.business.features.interview'
      ]
    }
  ];

  return (
    <section id="services" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4">{t('services.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('services.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2">{t(service.titleKey)}</h3>
                    <p className="text-muted-foreground">{t(service.descriptionKey)}</p>
                  </div>
                </div>
                <ul className="space-y-2 ml-16">
                  {service.features.map((featureKey, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {t(featureKey)}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

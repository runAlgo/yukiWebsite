import { useTranslation } from 'react-i18next';
import { Star } from 'lucide-react';

export function Testimonials() {
  const { t } = useTranslation();

  const testimonials = [
    {
      nameKey: 'testimonials.items.rajesh.name',
      roleKey: 'testimonials.items.rajesh.role',
      contentKey: 'testimonials.items.rajesh.content',
      rating: 5
    },
    {
      nameKey: 'testimonials.items.sita.name',
      roleKey: 'testimonials.items.sita.role',
      contentKey: 'testimonials.items.sita.content',
      rating: 5
    },
    {
      nameKey: 'testimonials.items.prakash.name',
      roleKey: 'testimonials.items.prakash.role',
      contentKey: 'testimonials.items.prakash.content',
      rating: 5
    },
    {
      nameKey: 'testimonials.items.anita.name',
      roleKey: 'testimonials.items.anita.role',
      contentKey: 'testimonials.items.anita.content',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4">{t('testimonials.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('testimonials.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card border border-border rounded-xl p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">{t(testimonial.contentKey)}</p>
              <div>
                <div className="font-medium">{t(testimonial.nameKey)}</div>
                <div className="text-sm text-muted-foreground">{t(testimonial.roleKey)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

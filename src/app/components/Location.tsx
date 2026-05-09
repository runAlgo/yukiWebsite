import { useTranslation } from 'react-i18next';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export function Location() {
  const { t } = useTranslation();

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4">{t('location.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('location.description')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="mb-2">{t('location.address.title')}</h3>
                  <p className="text-muted-foreground">
                    {t('location.address.line1')}<br />
                    {t('location.address.line2')}<br />
                    {t('location.address.line3')}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-3">{t('location.hours.title')}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('location.hours.weekdays')}</span>
                      <span>{t('location.hours.weekdaysTime')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('location.hours.saturday')}</span>
                      <span>{t('location.hours.saturdayTime')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="mb-4">{t('location.quickContact')}</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <a href="tel:+9779999999776" className="text-muted-foreground hover:text-primary transition-colors">
                    +977 9999999776
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <a href="mailto:info@yukiconsulting.com.np" className="text-muted-foreground hover:text-primary transition-colors">
                    info@yukiconsulting.com.np
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[500px] rounded-xl overflow-hidden border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3531.3691524787044!2d85.34635431506285!3d27.71846998279098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1925f233008b%3A0x9098215b4ed4dfa5!2sYuki%20Consulting%20%26%20Training%20Center!5e0!3m2!1sen!2snp!4v1620000000000!5m2!1sen!2snp"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Yuki Consulting & Training Center Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

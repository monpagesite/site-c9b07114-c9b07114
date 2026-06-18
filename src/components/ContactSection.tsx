import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  MapPin,
  Phone,
  Mail,
  Clock,
};

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-28 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-600 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-playfair font-bold text-4xl md:text-5xl text-primary mb-4">
            {siteContent.contact.title}
          </h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            {siteContent.contact.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {siteContent.contact.info.map((item, index) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap];
              const content = (
                <div
                  className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex items-start gap-6 ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{
                    transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
                  }}
                >
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={28} className="text-accent" />
                  </div>
                  <div className="flex-1 text-right">
                    <h3 className="font-semibold text-lg text-primary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-text-muted leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );

              if (item.link) {
                return (
                  <a key={index} href={item.link} className="block">
                    {content}
                  </a>
                );
              }

              return <div key={index}>{content}</div>;
            })}
          </div>

          {/* Map Placeholder */}
          <div
            className={`transition-all duration-600 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: isVisible ? '400ms' : '0ms' }}
          >
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-full min-h-[400px] relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin size={64} className="text-accent mx-auto mb-4" />
                  <h3 className="font-playfair font-bold text-2xl text-primary mb-2">
                    {siteContent.contact.mapPlaceholder}
                  </h3>
                  <p className="text-text-muted">
                    شارع الملك فهد، حي النزهة
                    <br />
                    جدة، المملكة العربية السعودية
                  </p>
                </div>
              </div>
              {/* In production, integrate with Google Maps or similar */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Stethoscope,
  Users,
  Activity,
  MessageSquare,
  ArrowLeft,
} from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Calendar,
  Stethoscope,
  Users,
  Activity,
  MessageSquare,
};

export const ServicesSection: React.FC = () => {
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
      id="services"
      ref={sectionRef}
      className="py-28 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-600 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-playfair font-bold text-4xl md:text-5xl text-primary mb-4">
            {siteContent.services.title}
          </h2>
          <p className="text-xl text-text-muted">
            {siteContent.services.subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteContent.services.items.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl p-10 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{
                  transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
                }}
              >
                <Icon size={48} className="text-accent mb-6" />
                <h3 className="font-semibold text-2xl text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-base text-text-muted leading-relaxed mb-4">
                  {service.description}
                </p>
                <a
                  href={service.linkHref}
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.querySelector(service.linkHref);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-accent font-medium flex items-center gap-2 hover:gap-3 transition-all duration-200"
                >
                  {service.link}
                  <ArrowLeft size={18} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

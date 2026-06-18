import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const DoctorsSection: React.FC = () => {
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
      id="doctors"
      ref={sectionRef}
      className="py-28 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div
          className={`text-center mb-20 transition-all duration-600 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-playfair font-bold text-4xl md:text-5xl text-primary mb-4">
            {siteContent.doctors.title}
          </h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            {siteContent.doctors.subtitle}
          </p>
        </div>

        {/* Featured Doctors */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {siteContent.doctors.featured.map((doctor, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 md:p-12 shadow-xl transition-all duration-600 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
              }}
            >
              <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                {/* Photo */}
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent to-secondary overflow-hidden border-4 border-accent">
                    <img
                      src={doctor.imageUrl}
                      alt={doctor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 text-right">
                  <h3 className="font-playfair font-bold text-2xl md:text-3xl text-primary mb-2">
                    {doctor.name}
                  </h3>
                  <p className="text-accent font-semibold text-lg mb-4">
                    {doctor.specialty}
                  </p>
                  <p className="text-text-muted text-base leading-relaxed mb-3">
                    {doctor.credentials}
                  </p>
                  <div className="flex items-start gap-2 text-text-muted">
                    <CheckCircle size={20} className="text-accent flex-shrink-0 mt-1" />
                    <p className="text-sm">{doctor.experience}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Statement */}
        <div
          className={`bg-primary text-white rounded-2xl p-10 md:p-12 text-center max-w-4xl mx-auto transition-all duration-600 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
          style={{
            transitionDelay: isVisible ? '300ms' : '0ms',
          }}
        >
          <h3 className="font-playfair font-bold text-3xl mb-4">
            {siteContent.doctors.teamStatement.title}
          </h3>
          <p className="text-lg leading-relaxed opacity-90">
            {siteContent.doctors.teamStatement.description}
          </p>
        </div>
      </div>
    </section>
  );
};

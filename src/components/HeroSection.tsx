import React, { useEffect, useRef } from 'react';
import { MessageCircle, Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animateElements = () => {
      if (contentRef.current) {
        contentRef.current.style.opacity = '1';
        contentRef.current.style.transform = 'translateY(0)';
      }
      
      setTimeout(() => {
        if (visualRef.current) {
          visualRef.current.style.opacity = '1';
          visualRef.current.style.transform = 'translateY(0)';
        }
      }, 200);
    };

    animateElements();
  }, []);

  const scrollToBooking = () => {
    const element = document.querySelector('#booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/966501234567', '_blank');
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 pb-16 md:pb-20 overflow-hidden"
      style={{
        background: '#FDFBF7',
        backgroundImage:
          'radial-gradient(circle at top right, rgba(212,175,55,0.08) 0%, transparent 60%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Content - 60% (3 columns) */}
          <div
            ref={contentRef}
            className="lg:col-span-3 text-right opacity-0 transition-all duration-600"
            style={{ transform: 'translateY(30px)' }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full text-sm font-medium tracking-wide mb-6">
              {siteContent.hero.badge}
            </div>

            {/* Headline */}
            <h1 className="font-playfair font-bold text-5xl md:text-6xl lg:text-7xl text-primary leading-tight mb-6">
              {siteContent.hero.headline.line1}
              <br />
              {siteContent.hero.headline.line2}{' '}
              <span className="text-accent">
                {siteContent.hero.headline.line2Accent}
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-xl md:text-2xl text-text-muted leading-relaxed mb-10 max-w-2xl">
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button
                onClick={scrollToBooking}
                className="bg-accent text-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-accent-hover transition-all duration-200 hover:scale-105 animate-pulse-subtle"
              >
                {siteContent.hero.cta.primary}
              </button>
              <button
                onClick={openWhatsApp}
                className="border-2 border-primary text-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary hover:text-white transition-all duration-200 flex items-center justify-center gap-2"
              >
                <MessageCircle size={24} />
                {siteContent.hero.cta.secondary}
              </button>
            </div>

            {/* Trust Signals */}
            <div className="flex flex-wrap gap-6 text-text-muted text-sm md:text-base">
              {siteContent.hero.trustSignals.map((signal, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="text-accent text-xl">✓</span>
                  <span>{signal}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual - 40% (2 columns) */}
          <div
            ref={visualRef}
            className="lg:col-span-2 opacity-0 transition-all duration-600"
            style={{ transform: 'translateY(30px)' }}
          >
            <div className="relative aspect-[4/5] bg-gradient-to-br from-surface to-border rounded-2xl border-4 border-accent overflow-hidden shadow-2xl">
              <img
                src={siteContent.hero.imageUrl}
                alt="عيادة الشفاء"
                className="w-full h-full object-cover"
              />
              
              {/* Floating Stats Card */}
              <div className="absolute bottom-8 left-8 bg-white p-6 rounded-xl shadow-lg">
                <div className="text-4xl font-bold text-primary mb-2">
                  {siteContent.hero.stats.patients}
                </div>
                <div className="text-text-muted mb-3">
                  {siteContent.hero.stats.label}
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-accent text-accent"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

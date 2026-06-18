import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Phone,
  Mail,
  MapPin,
};

export const Footer: React.FC = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div className="text-right">
            <h3 className="font-playfair font-bold text-2xl mb-4 text-accent">
              {siteContent.footer.about.title}
            </h3>
            <p className="text-white/80 leading-relaxed">
              {siteContent.footer.about.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-right">
            <h4 className="font-semibold text-lg mb-4 text-accent">
              {siteContent.footer.quickLinks.title}
            </h4>
            <ul className="space-y-3">
              {siteContent.footer.quickLinks.links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/80 hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="text-right">
            <h4 className="font-semibold text-lg mb-4 text-accent">
              {siteContent.footer.services.title}
            </h4>
            <ul className="space-y-3">
              {siteContent.footer.services.links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/80 hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="text-right">
            <h4 className="font-semibold text-lg mb-4 text-accent">
              {siteContent.footer.contact.title}
            </h4>
            <ul className="space-y-4">
              {siteContent.footer.contact.items.map((item, index) => {
                const Icon = iconMap[item.icon as keyof typeof iconMap];
                return (
                  <li key={index} className="flex items-start gap-3 justify-end">
                    <span className="text-white/80 text-sm">{item.text}</span>
                    <Icon size={18} className="text-accent flex-shrink-0 mt-0.5" />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8">
          <p className="text-center text-white/60 text-sm">
            {siteContent.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

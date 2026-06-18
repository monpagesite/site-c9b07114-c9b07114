import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Phone, Send } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const BookingSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    specialty: '',
    date: '',
    time: '',
    notes: '',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend API
    const message = `مرحباً، أود حجز موعد:\nالاسم: ${formData.name}\nالهاتف: ${formData.phone}\nالتخصص: ${formData.specialty}\nالتاريخ: ${formData.date}\nالوقت: ${formData.time}\nملاحظات: ${formData.notes}`;
    const whatsappUrl = `https://wa.me/966501234567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="booking"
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
            {siteContent.booking.title}
          </h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            {siteContent.booking.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Booking Form */}
          <div
            className={`lg:col-span-2 transition-all duration-600 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: isVisible ? '100ms' : '0ms' }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-xl"
            >
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <label className="block text-text font-medium mb-2 text-right">
                    {siteContent.booking.form.name.label}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={siteContent.booking.form.name.placeholder}
                    required
                    className="w-full px-4 py-3 border-2 border-border rounded-xl focus:border-accent focus:outline-none transition-colors text-right"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-text font-medium mb-2 text-right">
                    {siteContent.booking.form.phone.label}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={siteContent.booking.form.phone.placeholder}
                    required
                    className="w-full px-4 py-3 border-2 border-border rounded-xl focus:border-accent focus:outline-none transition-colors text-right"
                  />
                </div>
              </div>

              {/* Specialty */}
              <div className="mb-6">
                <label className="block text-text font-medium mb-2 text-right">
                  {siteContent.booking.form.specialty.label}
                </label>
                <select
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-border rounded-xl focus:border-accent focus:outline-none transition-colors text-right bg-white"
                >
                  <option value="">
                    {siteContent.booking.form.specialty.placeholder}
                  </option>
                  {siteContent.booking.form.specialty.options.map((option, index) => (
                    <option key={index} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Date */}
                <div>
                  <label className="block text-text font-medium mb-2 text-right">
                    {siteContent.booking.form.date.label}
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-border rounded-xl focus:border-accent focus:outline-none transition-colors text-right"
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="block text-text font-medium mb-2 text-right">
                    {siteContent.booking.form.time.label}
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-border rounded-xl focus:border-accent focus:outline-none transition-colors text-right bg-white"
                  >
                    <option value="">
                      {siteContent.booking.form.time.placeholder}
                    </option>
                    {siteContent.booking.form.time.options.map((option, index) => (
                      <option key={index} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div className="mb-8">
                <label className="block text-text font-medium mb-2 text-right">
                  {siteContent.booking.form.notes.label}
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder={siteContent.booking.form.notes.placeholder}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-border rounded-xl focus:border-accent focus:outline-none transition-colors text-right resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-accent text-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-accent-hover transition-all duration-200 hover:scale-105 flex items-center justify-center gap-2"
              >
                <Send size={20} />
                {siteContent.booking.form.submit}
              </button>
            </form>
          </div>

          {/* Contact Info Sidebar */}
          <div
            className={`transition-all duration-600 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: isVisible ? '200ms' : '0ms' }}
          >
            <div className="bg-primary text-white rounded-2xl p-8 sticky top-24">
              <h3 className="font-playfair font-bold text-2xl mb-6 text-right">
                {siteContent.booking.contactInfo.title}
              </h3>

              <div className="space-y-4">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/966501234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
                >
                  <MessageCircle size={24} className="text-accent" />
                  <div className="flex-1 text-right">
                    <div className="font-semibold">
                      {siteContent.booking.contactInfo.whatsapp}
                    </div>
                    <div className="text-sm opacity-80">
                      {siteContent.booking.contactInfo.phoneNumber}
                    </div>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+966501234567"
                  className="flex items-center gap-4 p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
                >
                  <Phone size={24} className="text-accent" />
                  <div className="flex-1 text-right">
                    <div className="font-semibold">
                      {siteContent.booking.contactInfo.phone}
                    </div>
                    <div className="text-sm opacity-80">
                      {siteContent.booking.contactInfo.phoneNumber}
                    </div>
                  </div>
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-white/20 text-sm text-right opacity-80 leading-relaxed">
                سنقوم بالتواصل معك خلال ساعات العمل لتأكيد الموعد وتزويدك بكافة
                التفاصيل اللازمة.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

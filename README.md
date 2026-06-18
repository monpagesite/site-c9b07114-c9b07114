# عيادة الشفاء - Al Shifa Clinic Website

A professional, production-ready medical clinic website built with modern web technologies. Features a complete RTL Arabic interface with elegant design and smooth user experience.

## 🏥 Features

- **Full RTL Support** - Complete right-to-left layout optimized for Arabic
- **Modern Design** - Classic professional aesthetic with warm trust-building elements
- **Responsive** - Mobile-first design that works beautifully on all devices
- **Interactive Booking** - Easy-to-use appointment booking system
- **Service Showcase** - Comprehensive medical services presentation
- **Doctor Profiles** - Featured medical team with credentials
- **Contact Integration** - WhatsApp and phone integration for instant communication
- **Smooth Animations** - Scroll-triggered reveal animations for engaging UX

## 🎨 Design System

### Color Palette
- **Primary**: #1E3A5F (Deep Navy - Trust & Professionalism)
- **Secondary**: #2C5282 (Medium Blue - Accents)
- **Accent**: #D4AF37 (Antique Gold - CTAs & Highlights)
- **Background**: #FDFBF7 (Warm Off-White)
- **Surface**: #F5F1E8 (Warm Cream)

### Typography
- **Headings**: Playfair Display (Serif - Luxury & Trust)
- **Body**: Cairo (Arabic-optimized Sans-serif)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── ServicesSection.tsx
│   ├── DoctorsSection.tsx
│   ├── BookingSection.tsx
│   ├── WhyUsSection.tsx
│   ├── ContactSection.tsx
│   ├── Footer.tsx
│   └── index.ts
├── lib/
│   └── siteContent.ts  # All site content and copy
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles & theme
```

## 🎯 Key Sections

1. **Hero** - Trust-building headline with immediate booking CTA
2. **Services** - 5 core medical offerings in responsive grid
3. **Doctors** - Team credibility with specialties and credentials
4. **Booking** - Integrated appointment form with WhatsApp integration
5. **Why Us** - Trust signals and value propositions
6. **Contact** - Multi-channel contact with location information
7. **Footer** - Complete site navigation and contact details

## 🔧 Technology Stack

- **Framework**: Vite + React 18
- **Language**: TypeScript (Strict mode)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display + Cairo)

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🌐 Deployment

This project is optimized for deployment on Vercel, Netlify, or any static hosting platform.

```bash
# Build production bundle
npm run build

# Output directory: dist/
```

## 📞 Contact Information

The website includes multiple contact methods:
- WhatsApp integration
- Phone call links
- Email contact
- Physical location display

## 🎨 Customization

All content is centralized in `src/lib/siteContent.ts` for easy customization. Update text, links, and content in one place.

## 📝 License

© 2024 عيادة الشفاء. All rights reserved.

---

**Built with care for patient trust and medical professionalism.**

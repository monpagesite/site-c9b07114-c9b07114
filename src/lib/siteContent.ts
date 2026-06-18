export const siteContent = {
  // Meta
  meta: {
    title: "عيادة الشفاء - رعاية طبية متكاملة",
    description: "احجز موعدك مع أطباء متخصصين في عيادة الشفاء. خدمات طبية شاملة، فريق طبي متكامل، ونظام حجز إلكتروني سريع. أكثر من 15 عامًا من الخبرة في خدمة المرضى.",
  },

  // Header
  header: {
    logo: "عيادة الشفاء",
    nav: [
      { label: "الرئيسية", href: "#home" },
      { label: "الخدمات", href: "#services" },
      { label: "الأطباء", href: "#doctors" },
      { label: "احجز موعد", href: "#booking" },
      { label: "تواصل معنا", href: "#contact" },
    ],
    cta: "احجز الآن",
  },

  // Hero Section
  hero: {
    badge: "عيادة معتمدة • أطباء مؤهلون",
    headline: {
      line1: "رعاية طبية متكاملة",
      line2: "تبدأ بحجز",
      line2Accent: "واحد",
    },
    subtext:
      "احجز موعدك مع أطباء متخصصين، واحصل على استشارات طبية موثوقة — كل ذلك في مكان واحد. نظام حجز سريع وخدمات شاملة تضع صحتك أولاً.",
    cta: {
      primary: "احجز موعدك الآن",
      secondary: "تواصل عبر واتساب",
    },
    trustSignals: [
      "أكثر من 15 عامًا من الخبرة",
      "فريق طبي متكامل",
      "نتائج فورية",
    ],
    stats: {
      patients: "1500+",
      label: "مريض راضٍ",
    },
    imageUrl: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1600&q=80",
  },

  // Services Section
  services: {
    title: "خدماتنا الطبية",
    subtitle: "رعاية صحية شاملة تغطي جميع احتياجاتك الطبية تحت سقف واحد",
    items: [
      {
        icon: "Calendar",
        title: "حجز المواعيد الإلكتروني",
        description:
          "نظام حجز فوري يتيح لك اختيار الطبيب والتخصص والوقت المناسب — بضغطة زر واحدة",
        link: "احجز الآن",
        linkHref: "#booking",
      },
      {
        icon: "Stethoscope",
        title: "الكشف الطبي العام",
        description:
          "فحوصات دورية شاملة واستشارات طبية دقيقة للحفاظ على صحتك الوقائية",
        link: "اعرف المزيد",
        linkHref: "#contact",
      },
      {
        icon: "Users",
        title: "التخصصات الطبية",
        description:
          "باطنية، أطفال، نساء وولادة، جلدية، أسنان — فريق متكامل من الأطباء المؤهلين",
        link: "تعرف على الأطباء",
        linkHref: "#doctors",
      },
      {
        icon: "Activity",
        title: "التحاليل والأشعة",
        description:
          "معمل متطور ونتائج سريعة — تحاليل شاملة وأشعة تشخيصية دقيقة",
        link: "المزيد من التفاصيل",
        linkHref: "#contact",
      },
      {
        icon: "MessageSquare",
        title: "الاستشارات عن بُعد",
        description:
          "تواصل مباشر مع أطباء العيادة عبر واتساب أو الهاتف — استشارات طبية من منزلك",
        link: "ابدأ الاستشارة",
        linkHref: "#contact",
      },
    ],
  },

  // Doctors Section
  doctors: {
    title: "فريقنا الطبي",
    subtitle: "أطباء معتمدون وذوو خبرة واسعة — نضع خبرتنا في خدمة صحتك",
    featured: [
      {
        name: "د. أحمد العمري",
        specialty: "استشاري الباطنة والقلب",
        credentials: "بكالوريوس الطب والجراحة، ماجستير أمراض القلب",
        experience: "أكثر من 18 عامًا من الخبرة في التشخيص والعلاج",
        imageUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "د. فاطمة الزهراني",
        specialty: "استشارية نساء وولادة",
        credentials: "بكالوريوس الطب، زمالة الكلية الملكية البريطانية",
        experience: "خبرة واسعة في متابعة الحمل والولادة الطبيعية",
        imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
      },
    ],
    teamStatement: {
      title: "فريق متكامل من التخصصات",
      description:
        "يضم فريقنا الطبي أطباء متخصصين في الباطنة، الأطفال، النساء والولادة، الجلدية، طب الأسنان، والعلاج الطبيعي — جميعهم حاصلون على شهادات معتمدة ويتمتعون بسنوات طويلة من الخبرة العملية.",
    },
  },

  // Booking Section
  booking: {
    title: "احجز موعدك الآن",
    subtitle: "املأ النموذج وسنتواصل معك خلال ساعات العمل لتأكيد موعدك",
    form: {
      name: {
        label: "الاسم الكامل",
        placeholder: "أدخل اسمك الكامل",
      },
      phone: {
        label: "رقم الهاتف",
        placeholder: "05xxxxxxxx",
      },
      specialty: {
        label: "التخصص المطلوب",
        placeholder: "اختر التخصص",
        options: [
          "الباطنة والقلب",
          "نساء وولادة",
          "أطفال",
          "جلدية",
          "أسنان",
          "علاج طبيعي",
        ],
      },
      date: {
        label: "التاريخ المفضل",
        placeholder: "اختر التاريخ",
      },
      time: {
        label: "الوقت المفضل",
        placeholder: "اختر الوقت",
        options: ["صباحي (8-12)", "مسائي (4-8)"],
      },
      notes: {
        label: "ملاحظات إضافية (اختياري)",
        placeholder: "أي معلومات إضافية تود إخبارنا بها",
      },
      submit: "إرسال الطلب",
    },
    contactInfo: {
      title: "أو تواصل معنا مباشرة",
      whatsapp: "واتساب",
      phone: "اتصل بنا",
      phoneNumber: "+966 50 123 4567",
    },
  },

  // Why Us Section
  whyUs: {
    title: "لماذا عيادة الشفاء؟",
    subtitle: "نضع مصلحة المريض في قلب كل ما نفعله",
    features: [
      {
        icon: "Award",
        title: "خبرة طويلة وموثوقة",
        description:
          "أكثر من 15 عامًا من الممارسة الطبية الناجحة وخدمة آلاف المرضى الراضين",
      },
      {
        icon: "Heart",
        title: "رعاية شاملة ومتكاملة",
        description:
          "من الكشف الطبي إلى التحاليل والعلاج — كل ما تحتاجه في مكان واحد",
      },
      {
        icon: "Clock",
        title: "نتائج سريعة ودقيقة",
        description:
          "معمل حديث يوفر نتائج التحاليل في نفس اليوم مع دقة عالية",
      },
      {
        icon: "Shield",
        title: "معايير صحية عالمية",
        description:
          "التزام كامل بمعايير النظافة والتعقيم وبروتوكولات السلامة الطبية",
      },
      {
        icon: "Smile",
        title: "تجربة مريحة ومميزة",
        description:
          "بيئة هادئة، موظفون ودودون، وحجز مرن يناسب جدولك الزمني",
      },
      {
        icon: "Zap",
        title: "نظام حجز ذكي",
        description:
          "احجز موعدك إلكترونيًا أو عبر واتساب — بدون انتظار طويل أو تعقيدات",
      },
    ],
  },

  // Contact Section
  contact: {
    title: "تواصل معنا",
    subtitle: "نحن هنا للإجابة على استفساراتك ومساعدتك في حجز موعدك",
    info: [
      {
        icon: "MapPin",
        title: "العنوان",
        detail: "شارع الملك فهد، حي النزهة، جدة، المملكة العربية السعودية",
      },
      {
        icon: "Phone",
        title: "الهاتف",
        detail: "+966 50 123 4567",
        link: "tel:+966501234567",
      },
      {
        icon: "Mail",
        title: "البريد الإلكتروني",
        detail: "info@alshifa-clinic.sa",
        link: "mailto:info@alshifa-clinic.sa",
      },
      {
        icon: "Clock",
        title: "أوقات العمل",
        detail: "السبت - الخميس: 8 صباحًا - 10 مساءً",
      },
    ],
    mapPlaceholder: "خريطة الموقع",
  },

  // Footer
  footer: {
    about: {
      title: "عيادة الشفاء",
      description:
        "نقدم رعاية طبية متكاملة بأعلى معايير الجودة والاحترافية منذ أكثر من 15 عامًا.",
    },
    quickLinks: {
      title: "روابط سريعة",
      links: [
        { label: "الرئيسية", href: "#home" },
        { label: "الخدمات", href: "#services" },
        { label: "الأطباء", href: "#doctors" },
        { label: "احجز موعد", href: "#booking" },
      ],
    },
    services: {
      title: "خدماتنا",
      links: [
        { label: "الباطنة والقلب", href: "#services" },
        { label: "نساء وولادة", href: "#services" },
        { label: "أطفال", href: "#services" },
        { label: "جلدية وتجميل", href: "#services" },
      ],
    },
    contact: {
      title: "تواصل معنا",
      items: [
        { icon: "Phone", text: "+966 50 123 4567" },
        { icon: "Mail", text: "info@alshifa-clinic.sa" },
        { icon: "MapPin", text: "جدة، السعودية" },
      ],
    },
    copyright: "© 2024 عيادة الشفاء. جميع الحقوق محفوظة.",
  },
} as const;

export type SiteContent = typeof siteContent;

export type ContactLang = 'ar' | 'en';

export interface PhoneLineItem {
  id: string;
  label: string;
  display: string;
  href: string;
}

export interface ContactDictionary {
  dir: 'rtl' | 'ltr';
  langToggleLabel: string;
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    whatsappCta: string;
    mapsCta: string;
  };
  direct: {
    kicker: string;
    title: string;
    subtitle: string;
    phoneCard: {
      title: string;
      desc: string;
      callBtn: string;
      lines: PhoneLineItem[];
    };
    whatsappCard: {
      title: string;
      desc: string;
      numberDisplay: string;
      numberDigits: string;
      chatCta: string;
      callMobileCta: string;
    };
    emailCard: {
      title: string;
      desc: string;
      value: string;
      sendCta: string;
      copyCta: string;
      copiedNotice: string;
    };
  };
  location: {
    kicker: string;
    title: string;
    subtitle: string;
    mapsCta: string;
    whatsappQuickLabel: string;
    summaryLandlinesLabel: string;
    summaryWhatsappLabel: string;
    summaryEmailLabel: string;
  };
  googleMapsUrl: string;
}

export const CONTACT_CONTENT: Record<ContactLang, ContactDictionary> = {
  ar: {
    dir: 'rtl',
    langToggleLabel: 'English',
    googleMapsUrl: 'https://maps.app.goo.gl/gW6xxMewXbiHiRUE9',
    hero: {
      kicker: 'المنطلق الأول لتأجير السيارات · الرياض',
      titleLine1: 'نحن هنا لخدمتك،',
      titleLine2: 'وتواصلك معنا أسهل',
      description:
        'فريق المنطلق الأول جاهز للإجابة عن استفساراتك حول السيارات والأسعار والحجوزات عبر الهاتف أو واتساب أو البريد الإلكتروني.',
      whatsappCta: 'تواصل عبر واتساب',
      mapsCta: 'موقعنا على خرائط جوجل',
    },
    direct: {
      kicker: 'قنوات التواصل المباشرة',
      title: 'اختر الوسيلة الأنسب لك',
      subtitle: 'جميع أرقام الاتصال وواتساب والبريد الرسمي للمنطلق الأول في الرياض.',
      phoneCard: {
        title: 'الاتصال الهاتفي',
        desc: 'تواصل مباشر مع فريق خدمة العملاء على أرقام الهاتف الثابت.',
        callBtn: 'اتصال',
        lines: [
          {
            id: 'line-1',
            label: 'الرقم الأول',
            display: '0112295707',
            href: 'tel:0112295707',
          },
          {
            id: 'line-2',
            label: 'الرقم الثاني',
            display: '011 232 1339',
            href: 'tel:0112321339',
          },
        ],
      },
      whatsappCard: {
        title: 'واتساب والجوال',
        desc: 'للاستفسارات السريعة وتأكيد التوفر والمواعيد مباشرة.',
        numberDisplay: '0509333593',
        numberDigits: '0509333593',
        chatCta: 'ابدأ محادثة واتساب',
        callMobileCta: 'اتصال بالجوال',
      },
      emailCard: {
        title: 'البريد الإلكتروني',
        desc: 'للمراسلات الرسمية وطلبات الشركات والعقود.',
        value: 'rentcar@almontaleq.com',
        sendCta: 'إرسال بريد إلكتروني',
        copyCta: 'نسخ البريد الإلكتروني',
        copiedNotice: 'تم نسخ البريد الإلكتروني: rentcar@almontaleq.com',
      },
    },
    location: {
      kicker: 'موقعنا · الرياض',
      title: 'تفضل بزيارتنا مباشرة عبر خرائط جوجل',
      subtitle:
        'اضغط لفتح موقع المنطلق الأول على خرائط جوجل والوصول الفوري عبر أسرع مسار إليك.',
      mapsCta: 'فتح الموقع على خرائط جوجل',
      whatsappQuickLabel: 'واتساب مباشر',
      summaryLandlinesLabel: 'الهاتف الثابت',
      summaryWhatsappLabel: 'الجوال والواتساب',
      summaryEmailLabel: 'البريد الرسمي',
    },
  },
  en: {
    dir: 'ltr',
    langToggleLabel: 'العربية',
    googleMapsUrl: 'https://maps.app.goo.gl/gW6xxMewXbiHiRUE9',
    hero: {
      kicker: 'Al-Montalaq First Car Rental · Riyadh',
      titleLine1: "We're here to help,",
      titleLine2: 'always one tap away',
      description:
        'Our team is ready to answer your questions about vehicles, rates, and bookings by phone, WhatsApp, or email.',
      whatsappCta: 'Chat on WhatsApp',
      mapsCta: 'Open Google Maps',
    },
    direct: {
      kicker: 'Direct Channels',
      title: 'Choose How to Reach Us',
      subtitle: 'All official phone, WhatsApp, and email lines for Al-Montalaq First in Riyadh.',
      phoneCard: {
        title: 'Phone Call',
        desc: 'Speak directly with our customer service desk via landline.',
        callBtn: 'Call',
        lines: [
          {
            id: 'line-1',
            label: 'Line 1',
            display: '0112295707',
            href: 'tel:0112295707',
          },
          {
            id: 'line-2',
            label: 'Line 2',
            display: '011 232 1339',
            href: 'tel:0112321339',
          },
        ],
      },
      whatsappCard: {
        title: 'WhatsApp & Mobile',
        desc: 'Fast replies for availability checks, rates, and bookings.',
        numberDisplay: '0509333593',
        numberDigits: '0509333593',
        chatCta: 'Start WhatsApp Chat',
        callMobileCta: 'Call Mobile',
      },
      emailCard: {
        title: 'Email Address',
        desc: 'For official inquiries, corporate accounts, and contracts.',
        value: 'rentcar@almontaleq.com',
        sendCta: 'Send Email',
        copyCta: 'Copy Email Address',
        copiedNotice: 'Email copied: rentcar@almontaleq.com',
      },
    },
    location: {
      kicker: 'Our Location · Riyadh',
      title: 'Visit Us Directly via Google Maps',
      subtitle:
        'Open Al-Montalaq First directly in Google Maps for instant directions along the fastest route.',
      mapsCta: 'Open in Google Maps',
      whatsappQuickLabel: 'Direct WhatsApp',
      summaryLandlinesLabel: 'Landlines',
      summaryWhatsappLabel: 'Mobile & WhatsApp',
      summaryEmailLabel: 'Official Email',
    },
  },
};

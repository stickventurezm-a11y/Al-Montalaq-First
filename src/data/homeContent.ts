export type HomeLang = 'ar' | 'en';

export const BRAND_GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/gW6xxMewXbiHiRUE9';

export interface HomePillar {
  number: string;
  title: string;
  desc: string;
}

export interface HomeStep {
  number: string;
  title: string;
  desc: string;
}

export interface HomeDictionary {
  dir: 'rtl' | 'ltr';
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    mapsLinkLabel: string;
  };
  why: {
    kicker: string;
    title: string;
    subtitle: string;
    pillars: HomePillar[];
  };
  journey: {
    kicker: string;
    title: string;
    subtitle: string;
    cta: string;
    steps: HomeStep[];
  };
  footer: {
    about: string;
    copyrightBrandAr: string;
    copyrightBrandEn: string;
    copyrightRights: string;
    copyrightYear: string;
  };
}

export const HOME_CONTENT: Record<HomeLang, HomeDictionary> = {
  ar: {
    dir: 'rtl',
    hero: {
      kicker: 'المنطلق الأول لتأجير السيارات · الرياض',
      titleLine1: 'انطلاقتك الأولى،',
      titleLine2: 'بحضور يليق بطريقك',
      description:
        'أسطول حديث ومفحوص بعناية، تسعير واضح لليومي والأسبوعي والشهري، واستلام مرن وسريع في الرياض خلال دقائق.',
      primaryCta: 'احجز الآن',
      secondaryCta: 'استكشف الأسطول',
      mapsLinkLabel: 'موقعنا في الرياض على خرائط جوجل',
    },
    why: {
      kicker: 'لماذا المنطلق الأول',
      title: 'تجربة تأجير مصممة على معايير الوضوح والراحة',
      subtitle:
        'نركّز على التفاصيل التي تجعل استلام السيارة وقيادتها أمراً سلساً وموثوقاً في كل مرة.',
      pillars: [
        {
          number: '01',
          title: 'أسطول حديث ومفحوص دورياً',
          desc: 'تُراجع كل مركبة فنياً وتُجهّز بالكامل داخلياً وخارجياً قبل تسليمها للعميل.',
        },
        {
          number: '02',
          title: 'تسعير واضح بدون رسوم مفاجئة',
          desc: 'خطط يومية وأسبوعية وشهرية شفافة تساعدك على اختيار التكلفة الأنسب لرحلتك.',
        },
        {
          number: '03',
          title: 'موقع واضح وسهولة في الاستلام',
          desc: 'وصول مباشر لموقعنا في الرياض عبر خرائط جوجل مع إجراءات استلام وإرجاع سريعة بدون انتظار.',
        },
        {
          number: '04',
          title: 'مساندة مستمرة خلال مدة العقد',
          desc: 'فريق خدمة العملاء متاح للرد على استفساراتك وتسهيل أي تمديد أو طلب إضافي.',
        },
      ],
    },
    journey: {
      kicker: 'خطوات بسيطة',
      title: 'احجز سيارتك في 3 خطوات',
      subtitle: 'من اختيار الطراز وحتى استلام المفتاح بإجراءات مرتبة وواضحة.',
      cta: 'ابدأ حجزك الآن',
      steps: [
        {
          number: '01',
          title: 'اختر السيارة والفترة',
          desc: 'تصفح الفئات المتاحة وحدد خطة التأجير المناسبة لجدولك.',
        },
        {
          number: '02',
          title: 'أكمل التفاصيل والإضافات',
          desc: 'حدد موعد الاستلام المناسب واختر أي إضافات مطلوبة كالتغطية الشاملة أو مقعد الأطفال.',
        },
        {
          number: '03',
          title: 'استلم المفتاح وانطلق',
          desc: 'ملخص حجزك جاهز للتأكيد والاستلام السريع مباشرة من موقعنا في الرياض.',
        },
      ],
    },
    footer: {
      about:
        'المنطلق الأول لتأجير السيارات في الرياض — نقدم تجربة قيادة موثوقة وراقية بأسطول متنوع وخدمة عملاء قريبة منك في كل خطوة.',
      copyrightYear: '2027',
      copyrightBrandAr: 'المنطلق الأول لتأجير السيارات',
      copyrightBrandEn: 'Al-Montalaq First',
      copyrightRights: 'جميع الحقوق محفوظة.',
    },
  },
  en: {
    dir: 'ltr',
    hero: {
      kicker: 'Al-Montalaq First Car Rental · Riyadh',
      titleLine1: 'Your first departure,',
      titleLine2: 'crafted for every road',
      description:
        'A modern, inspected fleet with transparent daily, weekly, and monthly rates and fast, flexible pickup in Riyadh within minutes.',
      primaryCta: 'Book Now',
      secondaryCta: 'Explore Fleet',
      mapsLinkLabel: 'Our Riyadh location on Google Maps',
    },
    why: {
      kicker: 'Why Al-Montalaq First',
      title: 'Rental built around clarity and calm execution',
      subtitle:
        'Every detail is tuned to make pickup, driving, and return effortless every time.',
      pillars: [
        {
          number: '01',
          title: 'Modern, regularly inspected fleet',
          desc: 'Every vehicle receives a technical check and full interior detailing prior to handover.',
        },
        {
          number: '02',
          title: 'Transparent tiered pricing',
          desc: 'Clear daily, weekly, and monthly plans designed with zero hidden surprises.',
        },
        {
          number: '03',
          title: 'Direct location & smooth pickup',
          desc: 'Easy navigation to our Riyadh location via Google Maps with quick, hassle-free handover.',
        },
        {
          number: '04',
          title: 'Support throughout your contract',
          desc: 'Our service team stays reachable for extensions, add-ons, and roadside assistance.',
        },
      ],
    },
    journey: {
      kicker: 'Simple Process',
      title: 'On the road in 3 steps',
      subtitle: 'From selecting your class to picking up the keys with minimal friction.',
      cta: 'Start Your Booking',
      steps: [
        {
          number: '01',
          title: 'Select vehicle & dates',
          desc: 'Browse our fleet categories and pick the plan that matches your schedule.',
        },
        {
          number: '02',
          title: 'Choose time & add-ons',
          desc: 'Pick your preferred pickup time and optional extras like full coverage or child seats.',
        },
        {
          number: '03',
          title: 'Pick up the keys & drive',
          desc: 'Your itemized preview summary is ready for smooth pickup at our Riyadh location.',
        },
      ],
    },
    footer: {
      about:
        'Al-Montalaq First Car Rental in Riyadh — delivering a reliable, refined driving experience backed by attentive customer service at every step.',
      copyrightYear: '2027',
      copyrightBrandAr: 'Al-Montalaq First Car Rental',
      copyrightBrandEn: 'Al-Montalaq First',
      copyrightRights: 'All rights reserved.',
    },
  },
};

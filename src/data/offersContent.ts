import heroSedanImg from '../assets/images/offers_hero_sedan_1797886970723.jpg';
import featuredSuvImg from '../assets/images/offers_featured_suv_1797886972000.jpg';
import cardCamryImg from '../assets/images/offer_card_camry_1797886972498.jpg';
import cardCompactSuvImg from '../assets/images/offer_card_compact_suv_1797886974011.jpg';
import cardEconomySedanImg from '../assets/images/offer_card_economy_sedan_1797886992706.jpg';
import cardExecutiveCoupeImg from '../assets/images/offer_card_executive_coupe_1797886993852.jpg';
import cardFamilyVanImg from '../assets/images/offer_card_family_van_1797886995590.jpg';
import cardSportSedanImg from '../assets/images/offer_card_sport_sedan_1797886993814.jpg';
import gallerySedanInteriorImg from '../assets/images/gallery_sedan_interior_1797888632142.jpg';
import gallerySedanRearImg from '../assets/images/gallery_sedan_rear_1797888631797.jpg';
import gallerySuvInteriorImg from '../assets/images/gallery_suv_interior_1797888633079.jpg';
import gallerySuvRearImg from '../assets/images/gallery_suv_rear_1797888633376.jpg';
import galleryDetailWheelImg from '../assets/images/gallery_detail_wheel_1797888651395.jpg';

export type OffersLang = 'ar' | 'en';
export type OfferCategory = 'all' | 'daily' | 'weekly' | 'monthly' | 'special';

export interface OfferItem {
  id: string;
  featured?: boolean;
  category: Exclude<OfferCategory, 'all'>;
  categoryLabel: string;
  badge: string;
  title: string;
  carName: string;
  carModel: string;
  shortDesc: string;
  fullDesc: string;
  originalPrice?: string;
  discountedPrice: string;
  discountPercent?: number;
  priceUnit: string;
  duration: string;
  validUntil?: string;
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  includedServices: string[];
  terms: string[];
  specs: { label: string; value: string }[];
}

export interface PackageItem {
  id: 'weekly' | 'monthly' | 'corporate';
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  cta: string;
  targetCategory: OfferCategory;
}

export interface TermAccordionItem {
  id: string;
  title: string;
  content: string;
}

export interface OffersDictionary {
  dir: 'rtl' | 'ltr';
  previewBanner: string;
  currencyLabel: string;
  hero: {
    kicker: string;
    title: string;
    titleLineOne: string;
    titleLineTwo: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
    highlights: { value: string; label: string }[];
  };
  featured: {
    kicker: string;
    originalLabel: string;
    discountedLabel: string;
    durationLabel: string;
    validityLabel: string;
    cta: string;
    detailsCta: string;
  };
  categories: {
    kicker: string;
    title: string;
    subtitle: string;
    items: { id: OfferCategory; label: string }[];
    emptyTitle: string;
    emptyDesc: string;
    resetCta: string;
  };
  card: {
    beforeLabel: string;
    afterLabel: string;
    durationLabel: string;
    validLabel: string;
    detailsCta: string;
  };
  packages: {
    kicker: string;
    title: string;
    subtitle: string;
    note: string;
    items: PackageItem[];
  };
  details: {
    backLabel: string;
    previewNote: string;
    priceComparisonTitle: string;
    previousPriceLabel: string;
    currentPriceLabel: string;
    savingBadgeLabel: string;
    durationLabel: string;
    validityLabel: string;
    aboutTitle: string;
    specsTitle: string;
    includedTitle: string;
    termsTitle: string;
    bookCta: string;
    similarTitle: string;
    closeAria: string;
    galleryLabel: string;
    zoomLabel: string;
    exitZoomLabel: string;
    zoomInLabel: string;
    zoomOutLabel: string;
    prevImageAria: string;
    nextImageAria: string;
  };
  terms: {
    kicker: string;
    title: string;
    subtitle: string;
    note: string;
    items: TermAccordionItem[];
  };
  finalCta: {
    title: string;
    description: string;
    cta: string;
    secondaryCta: string;
  };
  homeTeaser: {
    kicker: string;
    title: string;
    subtitle: string;
    cta: string;
    detailsCta: string;
  };
  footer: {
    about: string;
    copyright: string;
  };
  offers: OfferItem[];
}

export const OFFERS_CONTENT: Record<OffersLang, OffersDictionary> = {
  ar: {
    dir: 'rtl',
    previewBanner: 'أسعار وبيانات العروض قابلة للتأكيد النهائي حسب التوفر الفعلي في الرياض عند الحجز.',
    currencyLabel: 'ر.س',
    hero: {
      kicker: 'المنطلق الأول لتأجير السيارات · الرياض',
      title: 'عروض المنطلق الأول... قيمة أوضح، وقيادة أرقى',
      titleLineOne: 'عروض المنطلق الأول',
      titleLineTwo: 'قيمة أوضح، وقيادة أرقى',
      description:
        'اكتشف باقاتنا المختارة للتأجير اليومي والأسبوعي والشهري، بتسعيرة شفافة وتجهيز كامل من مقرنا في الرياض.',
      primaryCta: 'استكشف العروض',
      secondaryCta: 'عرض الباقات',
      image: heroSedanImg,
      imageAlt: 'سيارة سيدان فاخرة بيضاء من أسطول المنطلق الأول في الرياض',
      highlights: [
        { value: '4', label: 'فئات عروض مرنة' },
        { value: '7', label: 'خيارات سيارات متنوعة' },
        { value: '3', label: 'باقات تأجير منظمة' },
      ],
    },
    featured: {
      kicker: 'العرض الأبرز هذا الشهر',
      originalLabel: 'قبل الخصم',
      discountedLabel: 'سعر العرض',
      durationLabel: 'المدة',
      validityLabel: 'الصلاحية',
      cta: 'استفد من العرض',
      detailsCta: 'كامل التفاصيل',
    },
    categories: {
      kicker: 'تصفّح حسب المدة',
      title: 'جميع العروض المتاحة',
      subtitle: 'اختر الفئة الأنسب لمشوارك اليومي أو رحلتك الأسبوعية أو التزاماتك الشهرية في الرياض.',
      items: [
        { id: 'all', label: 'كل العروض' },
        { id: 'monthly', label: 'الباقات الشهرية' },
        { id: 'special', label: 'الإصدارات الخاصة' },
        { id: 'weekly', label: 'العروض الأسبوعية' },
        { id: 'daily', label: 'التأجير اليومي' },
      ],
      emptyTitle: 'لا توجد عروض مطابقة في هذه الفئة حالياً',
      emptyDesc: 'جرّب اختيار فئة أخرى أو استعراض جميع العروض المتاحة.',
      resetCta: 'عرض جميع العروض',
    },
    card: {
      beforeLabel: 'قبل الخصم',
      afterLabel: 'بعد الخصم',
      durationLabel: 'المدة',
      validLabel: 'صالح حتى',
      detailsCta: 'تفاصيل العرض',
    },
    packages: {
      kicker: 'باقات مرنة',
      title: 'باقات التأجير حسب الاستخدام',
      subtitle: 'خيارات منظمة تساعدك على اختيار المدة الأنسب لاحتياجاتك الشخصية أو المهنية.',
      note: 'تخضع تفاصيل الباقات لتأكيد الحجز الفعلي لدى المنطلق الأول بالرياض.',
      items: [
        {
          id: 'weekly',
          title: 'التأجير الأسبوعي',
          subtitle: 'رحلات العائلة والعمل القصيرة',
          description:
            'باقة عملية مصممة للتنقلات الأسبوعية تمنحك مرونة استلام مريحة وتكلفة واضحة مقارنة بالتأجير اليومي.',
          highlights: ['مدة مرنة من 7 أيام', 'خيارات سيارات متعددة', 'خدمة دعم خلال المدة'],
          cta: 'اكتشف الباقة',
          targetCategory: 'weekly',
        },
        {
          id: 'monthly',
          title: 'التأجير الشهري',
          subtitle: 'استقرار ووضوح في التكلفة',
          description:
            'حل مريح لمن يحتاج سيارة لفترات أطول مع جدول واضح للصيانة الدورية ومتابعة مستمرة لحالة المركبة.',
          highlights: ['مدة تبدأ من 30 يوماً', 'صيانة دورية مشمولة', 'إمكانية التجديد المرن'],
          cta: 'اكتشف الباقة',
          targetCategory: 'monthly',
        },
        {
          id: 'corporate',
          title: 'عروض الشركات والأعمال',
          subtitle: 'أسطول مخصص للفرق التنفيذية',
          description:
            'ترتيبات مرنة للشركات وفرق العمل لتوفير سيارات فاخرة أو عملية وفق عقود مخصصة ومتابعة مباشرة.',
          highlights: ['عقود مرنة حسب الطلب', 'فواتير منظمة للأعمال', 'تنسيق مباشر بالرياض'],
          cta: 'اكتشف الباقة',
          targetCategory: 'special',
        },
      ],
    },
    details: {
      backLabel: 'العودة إلى العروض',
      previewNote: 'تُؤكد الأسعار والتوفر النهائي مباشرة عند إرسال طلب الحجز لدى المنطلق الأول في الرياض.',
      priceComparisonTitle: 'ملخص السعر والخصم',
      previousPriceLabel: 'السعر السابق',
      currentPriceLabel: 'السعر بعد الخصم',
      savingBadgeLabel: 'قيمة الميزة',
      durationLabel: 'مدة التأجير المشمولة',
      validityLabel: 'صلاحية العرض',
      aboutTitle: 'تفاصيل العرض',
      specsTitle: 'نظرة عامة على السيارة',
      includedTitle: 'الخدمات المشمولة',
      termsTitle: 'شروط هذا العرض',
      bookCta: 'احجز هذه السيارة',
      similarTitle: 'سيارات أخرى بعروض مشابهة',
      closeAria: 'إغلاق نافذة تفاصيل العرض',
      galleryLabel: 'معرض صور السيارة',
      zoomLabel: 'تكبير الصورة',
      exitZoomLabel: 'خروج من التكبير',
      zoomInLabel: 'تكبير إضافي',
      zoomOutLabel: 'تصغير',
      prevImageAria: 'الصورة السابقة',
      nextImageAria: 'الصورة التالية',
    },
    terms: {
      kicker: 'معلومات مهمة',
      title: 'شروط وأحكام العروض',
      subtitle: 'إرشادات واضحة لفهم آلية الاستفادة من العروض قبل تأكيد طلب الحجز.',
      note: 'تُعتمد الشروط النهائية ضمن العقد الرسمي الصادر من المنطلق الأول بالرياض.',
      items: [
        {
          id: 'validity',
          title: 'فترة صلاحية العرض',
          content:
            'تُحدد فترة الصلاحية لكل حملة بشكل مستقل لدى المنطلق الأول، وتخضع للتحديث حسب المواسم.',
        },
        {
          id: 'vehicles',
          title: 'السيارات والفئات المشمولة',
          content:
            'يشمل كل عرض الفئة أو الطراز المذكور في بطاقة العرض حسب التوفر الفعلي لدى مقر المنطلق الأول في الرياض عند الطلب.',
        },
        {
          id: 'duration',
          title: 'مدة التأجير المطلوبة',
          content:
            'تعتمد أسعار العروض الأسبوعية والشهرية على إتمام المدة الكاملة المذكورة في العرض؛ وقد تختلف التسعيرة عند تغيير المدة.',
        },
        {
          id: 'eligibility',
          title: 'شروط الاستفادة والأهلية',
          content:
            'تخضع الاستفادة من العروض لسياسات التأجير الرسمية لدى المنطلق الأول، بما يشمل متطلبات الرخصة والهوية والتأمين.',
        },
        {
          id: 'fees',
          title: 'الرسوم والخدمات الإضافية',
          content:
            'قد تخضع الإضافات الاختيارية مثل التغطية الشاملة الإضافية أو الكيلومترات الزائدة لرسوم منفصلة تُوضح عند تأكيد العقد.',
        },
        {
          id: 'combining',
          title: 'الجمع بين العروض',
          content:
            'لا يتم الجمع بين أكثر من عرض ترويجي على العقد نفسه ما لم تنص شروط الحملة الرسمية على خلاف ذلك.',
        },
      ],
    },
    finalCta: {
      title: 'وجدت العرض المناسب لك؟',
      description: 'اختر سيارتك واستمتع بتجربة تأجير مريحة ومباشرة مع المنطلق الأول في الرياض.',
      cta: 'استعرض أسطول السيارات',
      secondaryCta: 'تواصل معنا',
    },
    homeTeaser: {
      kicker: 'اختيارات المنطلق الأول',
      title: 'عروض مميزة لك',
      subtitle: 'مجموعة مختارة من العروض المصممة لتمنحك قيمة أعلى في تنقلاتك.',
      cta: 'اكتشف جميع العروض',
      detailsCta: 'تفاصيل العرض',
    },
    footer: {
      about:
        'المنطلق الأول لتأجير السيارات · الرياض — تجربة قيادة موثوقة وراقية بأسطول متنوع وخدمة مباشرة في كل خطوة.',
      copyright: '© 2027 المنطلق الأول لتأجير السيارات · Al-Montalaq First — جميع الحقوق محفوظة.',
    },
    offers: [
      {
        id: 'featured-flagship-suv',
        featured: true,
        category: 'monthly',
        categoryLabel: 'عروض شهرية',
        badge: 'وفر 20%',
        title: 'عرض الشهر للرحلات العائلية والتنفيذية',
        carName: 'دفع رباعي فاخر عائلي',
        carModel: 'فئة SUV · موديل حديث',
        shortDesc:
          'مساحة رحبة وتجهيزات أمان متقدمة مع سعر شهري مخفّض يناسب الرحلات الطويلة والاستخدام العائلي الراقي.',
        fullDesc:
          'يجمع هذا العرض بين الرحابة والهدوء على الطريق مع وضوح كامل في التكلفة الشهرية. صُمم ليمنحك أفضل قيمة عند استئجار سيارة دفع رباعي عائلية فاخرة من مقرنا في الرياض.',
        originalPrice: '9,500',
        discountedPrice: '7,600',
        discountPercent: 20,
        priceUnit: 'شهرياً',
        duration: '30 يوماً متواصلة',
        validUntil: 'متاح حتى نهاية الشهر',
        image: featuredSuvImg,
        imageAlt: 'سيارة دفع رباعي عائلية فاخرة باللون الفضي داخل استوديو مضاء',
        gallery: [
          { src: featuredSuvImg, alt: 'واجهة سيارة دفع رباعي عائلية فاخرة' },
          { src: gallerySuvRearImg, alt: 'منظر خلفي جانبي لفئة الدفع الرباعي' },
          { src: gallerySuvInteriorImg, alt: 'مقصورة داخلية رحبة وسقف بانورامي' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل الجنوط الرياضية والإضاءة الأمامية' },
          { src: gallerySedanInteriorImg, alt: 'تفاصيل لوحة القيادة الرقمية' },
        ],
        includedServices: [
          'صيانة دورية مجدولة خلال مدة العقد',
          'مساعدة على الطريق عند الحاجة',
          'فحص وتسليم جاهز للرحلات الطويلة',
          'دعم عملاء مباشر من فريقنا في الرياض',
        ],
        terms: [
          'يسري السعر الموضح عند التعاقد لمدة 30 يوماً متواصلة.',
          'تخضع السيارة للتوفر الفعلي لدى المنطلق الأول بالرياض وقت الطلب.',
          'تُؤكد جميع الشروط النهائية عند توقيع العقد الرسمي.',
        ],
        specs: [
          { label: 'الفئة', value: 'دفع رباعي فاخر' },
          { label: 'المقاعد', value: '7 ركاب' },
          { label: 'ناقل الحركة', value: 'أوتوماتيك' },
          { label: 'مناسب لـ', value: 'العائلات والسفر' },
        ],
      },
      {
        id: 'daily-city-sedan',
        category: 'daily',
        categoryLabel: 'عروض يومية',
        badge: 'الأكثر طلباً',
        title: 'عرض التنقل اليومي داخل الرياض',
        carName: 'سيدان عصرية مدمجة',
        carModel: 'فئة اقتصادية راقية',
        shortDesc: 'خيار أنيق وموفر للوقود يناسب المشاوير اليومية والالتزامات السريعة داخل المدينة.',
        fullDesc:
          'عرض يومي عملي صُمم للباحثين عن سيارة حديثة سهلة القيادة ومريحة في تنقلات الرياض اليومية، مع تسعيرة شفافة قبل وبعد الخصم.',
        originalPrice: '200',
        discountedPrice: '170',
        discountPercent: 15,
        priceUnit: 'يومياً',
        duration: '1 – 3 أيام',
        validUntil: 'متاح الآن',
        image: cardEconomySedanImg,
        imageAlt: 'سيارة سيدان عصرية بيضاء داخل صالة عرض فاتحة',
        gallery: [
          { src: cardEconomySedanImg, alt: 'واجهة سيارة سيدان عصرية بيضاء' },
          { src: gallerySedanRearImg, alt: 'منظر خلفي جانبي لفئة السيدان' },
          { src: gallerySedanInteriorImg, alt: 'المقصورة الأمامية ولوحة القيادة الرقمية' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل الجنوط والإضاءة الأمامية LED' },
        ],
        includedServices: [
          'تجهيز ونظافة كاملة قبل التسليم',
          'تأمين أساسي وفق سياسة التأجير',
          'استلام سريع ومباشر من مقرنا في الرياض',
        ],
        terms: [
          'تُحسب الأيام الإضافية حسب التسعيرة المعتمدة في العقد الرسمي.',
          'تخضع السيارة للتوفر الفعلي وقت تأكيد الحجز.',
        ],
        specs: [
          { label: 'الفئة', value: 'سيدان مدمجة' },
          { label: 'المقاعد', value: '5 ركاب' },
          { label: 'ناقل الحركة', value: 'أوتوماتيك' },
          { label: 'مناسب لـ', value: 'التنقل اليومي' },
        ],
      },
      {
        id: 'weekly-midsize-sedan',
        category: 'weekly',
        categoryLabel: 'عروض أسبوعية',
        badge: 'ميزة الأسبوع',
        title: 'عرض نهاية الأسبوع ورحلات العمل',
        carName: 'سيدان متوسطة تنفيذية',
        carModel: 'لون كحلي · فئة الأعمال',
        shortDesc: 'اتزان ممتاز بين الأداء والراحة مع سعر أسبوعي واضح ومناسب لرحلات العمل.',
        fullDesc:
          'عرض أسبوعي موجه للرحلات القصيرة والتزامات العمل الممتدة لأسبوع كامل، يوفر مقصورة هادئة وحضوراً أنيقاً على الطريق.',
        originalPrice: '1,650',
        discountedPrice: '1,390',
        discountPercent: 16,
        priceUnit: 'أسبوعياً',
        duration: '7 أيام متواصلة',
        validUntil: 'متاح للحجز المسبق',
        image: cardCamryImg,
        imageAlt: 'سيارة سيدان تنفيذية باللون الأزرق الداكن في استوديو أبيض',
        gallery: [
          { src: cardCamryImg, alt: 'واجهة سيارة سيدان تنفيذية زرقاء داكنة' },
          { src: gallerySedanRearImg, alt: 'منظر خلفي وإضاءة LED ممتدة' },
          { src: gallerySedanInteriorImg, alt: 'مقصورة القيادة والمقاعد الجلدية' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل العجلات الرياضية والمصابيح' },
        ],
        includedServices: [
          'جاهزية فنية كاملة قبل التسليم',
          'خدمة دعم خلال أيام الأسبوع',
          'تجهيز داخلي مريح للرحلات',
        ],
        terms: [
          'يلزم استكمال مدة 7 أيام للاستفادة من التسعيرة الأسبوعية.',
          'تُؤكد التفاصيل النهائية عند استلام السيارة في الرياض.',
        ],
        specs: [
          { label: 'الفئة', value: 'سيدان متوسطة' },
          { label: 'المقاعد', value: '5 ركاب' },
          { label: 'ناقل الحركة', value: 'أوتوماتيك' },
          { label: 'مناسب لـ', value: 'رحلات العمل' },
        ],
      },
      {
        id: 'weekly-compact-suv',
        category: 'weekly',
        categoryLabel: 'عروض أسبوعية',
        badge: 'وفر 18%',
        title: 'انطلق بثقة مع فئة الكروس أوفر',
        carName: 'كروس أوفر رياضية مدمجة',
        carModel: 'لون جرافيتي · موديل حديث',
        shortDesc: 'ارتفاع مريح للطريق ومساحة أمتعة عملية ضمن عرض أسبوعي متوازن.',
        fullDesc:
          'خيار مثالي للعائلات الصغيرة ومحبي القيادة المرتفعة والمريحة، يجمع بين الأناقة والعملية في عرض أسبوعي مصمم بوضوح كامل.',
        originalPrice: '2,100',
        discountedPrice: '1,720',
        discountPercent: 18,
        priceUnit: 'أسبوعياً',
        duration: '7 أيام متواصلة',
        validUntil: 'عرض الموسم',
        image: cardCompactSuvImg,
        imageAlt: 'سيارة كروس أوفر رمادية داكنة داخل استوديو رمادي فاتح',
        gallery: [
          { src: cardCompactSuvImg, alt: 'واجهة كروس أوفر رياضية رمادية داكنة' },
          { src: gallerySuvRearImg, alt: 'منظر خلفي جانبي لفئة الكروس أوفر' },
          { src: gallerySuvInteriorImg, alt: 'مقصورة داخلية واسعة مع سقف بانورامي' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل الجنوط والمصابيح الأمامية' },
        ],
        includedServices: [
          'فحص سلامة شامل قبل التسليم',
          'مساحة تخزين رحبة للحقائب',
          'خيارات تمديد مرنة بالتنسيق المباشر معنا',
        ],
        terms: [
          'يلزم استكمال مدة الأسبوع للاستفادة من سعر الخصم.',
          'تُوضح الإضافات الاختيارية عند تأكيد الحجز.',
        ],
        specs: [
          { label: 'الفئة', value: 'كروس أوفر مدمجة' },
          { label: 'المقاعد', value: '5 ركاب' },
          { label: 'ناقل الحركة', value: 'أوتوماتيك' },
          { label: 'مناسب لـ', value: 'الرحلات والمدينة' },
        ],
      },
      {
        id: 'special-executive-sedan',
        category: 'special',
        categoryLabel: 'عروض خاصة',
        badge: 'عرض الشركات',
        title: 'باقة الضيافة واستقبال الشخصيات',
        carName: 'سيدان فاخرة للأعمال',
        carModel: 'لون فضي شامبين · فئة VIP',
        shortDesc: 'حضور راقٍ ومقصورة فاخرة مصممة للاجتماعات المهمة والمناسبات الخاصة.',
        fullDesc:
          'عرض خاص موجّه لعملاء الأعمال والمناسبات الرسمية في الرياض، يبرز الفئة التنفيذية بأناقة هادئة وخدمة تسليم دقيقة.',
        originalPrice: '780',
        discountedPrice: '650',
        discountPercent: 17,
        priceUnit: 'يومياً',
        duration: '2 – 5 أيام',
        validUntil: 'باقة خاصة',
        image: cardExecutiveCoupeImg,
        imageAlt: 'سيارة سيدان فاخرة بلون شامبين فضي داخل صالة عرض راقية',
        gallery: [
          { src: cardExecutiveCoupeImg, alt: 'واجهة سيدان فاخرة بلون شامبين فضي' },
          { src: gallerySedanInteriorImg, alt: 'مقصورة فاخرة وشاشة وسطية متكاملة' },
          { src: gallerySedanRearImg, alt: 'تصميم خلفي أنيق وإضاءة LED' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل العجلات المعدنية والإضاءة' },
        ],
        includedServices: [
          'أولوية تجهيز وتسليم نظيف وفاخر',
          'تنسيق مباشر لاحتياجات الأعمال',
          'مناسبة للاستقبال والمناسبات الرسمية',
        ],
        terms: [
          'يُوصى بالحجز المسبق للتحقق من توفر الفئة التنفيذية.',
          'تخضع الإضافات الخاصة لتنسيق مسبق مع فريق المنطلق الأول.',
        ],
        specs: [
          { label: 'الفئة', value: 'سيدان فاخرة' },
          { label: 'المقاعد', value: '5 ركاب' },
          { label: 'ناقل الحركة', value: 'أوتوماتيك' },
          { label: 'مناسب لـ', value: 'الأعمال والضيافة' },
        ],
      },
      {
        id: 'monthly-family-mpv',
        category: 'monthly',
        categoryLabel: 'عروض شهرية',
        badge: 'قيمة العائلة',
        title: 'رحابة العائلة طوال الشهر',
        carName: 'فان عائلي فاخر واسع',
        carModel: 'لون أسود لؤلؤي · 7 مقاعد',
        shortDesc: 'مقصورة رحبة تتسع للعائلة والأمتعة بكل راحة مع خطة شهرية واضحة.',
        fullDesc:
          'صُممت هذه الباقة الشهرية للعائلات الكبيرة والتنقلات الجماعية، وتعرض بوضوح الفرق بين السعر الأساسي وسعر العرض المخفض.',
        originalPrice: '8,200',
        discountedPrice: '6,900',
        discountPercent: 16,
        priceUnit: 'شهرياً',
        duration: '30 يوماً',
        validUntil: 'حتى نهاية الشهر',
        image: cardFamilyVanImg,
        imageAlt: 'فان عائلي فاخر باللون الأسود في استوديو حديث مضاء',
        gallery: [
          { src: cardFamilyVanImg, alt: 'واجهة فان عائلي فاخر باللون الأسود' },
          { src: gallerySuvInteriorImg, alt: 'مقاعد رحبة مع تكييف خلفي وسقف زجاجي' },
          { src: gallerySuvRearImg, alt: 'منظر خلفي جانبي للمساحة الواسعة' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل العجلات والإضاءة الحديثة' },
        ],
        includedServices: [
          'مقاعد واسعة وتكييف خلفي منفصل',
          'متابعة دورية خلال فترة التعاقد',
          'جاهزية كاملة للرحلات العائلية',
        ],
        terms: [
          'تشمل التغطية الأساسية وتُوضح الإضافات عند التعاقد.',
          'يسري السعر الشهري عند استكمال مدة 30 يوماً متواصلة.',
        ],
        specs: [
          { label: 'الفئة', value: 'فان عائلي MPV' },
          { label: 'المقاعد', value: '7 ركاب' },
          { label: 'ناقل الحركة', value: 'أوتوماتيك' },
          { label: 'مناسب لـ', value: 'العائلات الكبيرة' },
        ],
      },
      {
        id: 'special-sport-sedan',
        category: 'special',
        categoryLabel: 'عروض خاصة',
        badge: 'إصدار خاص',
        title: 'تجربة قيادة رياضية أنيقة',
        carName: 'سيدان رياضية فاخرة',
        carModel: 'لون أخضر زمردي · فئة خاصة',
        shortDesc: 'تصميم ديناميكي جذاب وحضور متفرد لمحبي الأداء الراقي في عطلات نهاية الأسبوع.',
        fullDesc:
          'عرض خاص يضيف طابعاً حماسياً وأنيقاً لتجربتك، مع إبراز السعر الأصلي وسعر العرض بطريقة واضحة وسهلة المقارنة.',
        originalPrice: '620',
        discountedPrice: '520',
        discountPercent: 16,
        priceUnit: 'يومياً',
        duration: '1 – 4 أيام',
        validUntil: 'متاح بكمية محدودة',
        image: cardSportSedanImg,
        imageAlt: 'سيارة سيدان رياضية بلون أخضر زمردي معدني في استوديو فاتح',
        gallery: [
          { src: cardSportSedanImg, alt: 'واجهة سيدان رياضية بلون أخضر زمردي' },
          { src: gallerySedanRearImg, alt: 'منظر خلفي ديناميكي وإضاءة LED' },
          { src: gallerySedanInteriorImg, alt: 'مقصورة رياضية بلوحة عدادات رقمية' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل الجنوط والمصابيح الأمامية' },
        ],
        includedServices: [
          'فحص أداء وسلامة قبل كل رحلة',
          'تجهيز خارجي وداخلي فاخر',
          'دعم مباشر من فريقنا في الرياض',
        ],
        terms: [
          'يخضع التأجير لشروط الفئات الخاصة المعتمدة لدى المنطلق الأول.',
          'تُؤكد إتاحة السيارة عند إرسال طلب الحجز.',
        ],
        specs: [
          { label: 'الفئة', value: 'سيدان رياضية' },
          { label: 'المقاعد', value: '5 ركاب' },
          { label: 'ناقل الحركة', value: 'أوتوماتيك' },
          { label: 'مناسب لـ', value: 'عطلة نهاية الأسبوع' },
        ],
      },
    ],
  },
  en: {
    dir: 'ltr',
    previewBanner: 'Offer rates and availability are confirmed directly upon booking in Riyadh.',
    currencyLabel: 'SAR',
    hero: {
      kicker: 'Al-Montalaq First Car Rental · Riyadh',
      title: 'Al-Montalaq First Offers... Clearer Value, Refined Drives',
      titleLineOne: 'Al-Montalaq First Offers',
      titleLineTwo: 'Clearer Value, Refined Drives',
      description:
        'Explore our curated daily, weekly, and monthly rental offers with transparent pricing and full preparation in Riyadh.',
      primaryCta: 'Explore Offers',
      secondaryCta: 'View Packages',
      image: heroSedanImg,
      imageAlt: 'Luxury pearl-white sedan from Al-Montalaq First in Riyadh',
      highlights: [
        { value: '4', label: 'Flexible offer tiers' },
        { value: '7', label: 'Curated vehicle options' },
        { value: '3', label: 'Structured rental plans' },
      ],
    },
    featured: {
      kicker: 'Featured Offer This Month',
      originalLabel: 'Original Price',
      discountedLabel: 'Offer Price',
      durationLabel: 'Duration',
      validityLabel: 'Validity',
      cta: 'Claim This Offer',
      detailsCta: 'Full Details',
    },
    categories: {
      kicker: 'Browse by Duration',
      title: 'All Available Offers',
      subtitle: 'Filter by duration or special edition to match your daily, weekly, or monthly drive in Riyadh.',
      items: [
        { id: 'all', label: 'All Offers' },
        { id: 'monthly', label: 'Monthly Plans' },
        { id: 'special', label: 'Special Editions' },
        { id: 'weekly', label: 'Weekly Deals' },
        { id: 'daily', label: 'Daily Drives' },
      ],
      emptyTitle: 'No offers in this category right now',
      emptyDesc: 'Try selecting another tier or view all available offers.',
      resetCta: 'View All Offers',
    },
    card: {
      beforeLabel: 'Before',
      afterLabel: 'Offer',
      durationLabel: 'Duration',
      validLabel: 'Valid until',
      detailsCta: 'Offer Details',
    },
    packages: {
      kicker: 'Flexible Plans',
      title: 'Rental Packages by Need',
      subtitle: 'Structured options that help you pick the right duration for personal or business travel.',
      note: 'Package details are confirmed directly with Al-Montalaq First in Riyadh.',
      items: [
        {
          id: 'weekly',
          title: 'Weekly Rental',
          subtitle: 'Short family & business trips',
          description:
            'A practical weekly structure built for extended city stays or quick business schedules with transparent pricing.',
          highlights: ['Flexible 7-day baseline', 'Multiple vehicle categories', 'Dedicated support line'],
          cta: 'Explore Package',
          targetCategory: 'weekly',
        },
        {
          id: 'monthly',
          title: 'Monthly Rental',
          subtitle: 'Stability & predictable cost',
          description:
            'A calm longer-term option with clear scheduling, periodic maintenance checks, and easy renewal coordination.',
          highlights: ['30-day structured term', 'Scheduled maintenance included', 'Flexible renewal options'],
          cta: 'Explore Package',
          targetCategory: 'monthly',
        },
        {
          id: 'corporate',
          title: 'Corporate & Business',
          subtitle: 'Dedicated executive fleets',
          description:
            'Tailored arrangements for companies and executive teams needing refined or practical vehicles under clear terms.',
          highlights: ['Custom duration contracts', 'Structured business billing', 'Direct Riyadh coordination'],
          cta: 'Explore Package',
          targetCategory: 'special',
        },
      ],
    },
    details: {
      backLabel: 'Back to Offers',
      previewNote: 'Final rates and availability are confirmed directly upon booking with Al-Montalaq First in Riyadh.',
      priceComparisonTitle: 'Price & Savings Summary',
      previousPriceLabel: 'Previous Price',
      currentPriceLabel: 'Offer Price',
      savingBadgeLabel: 'Offer Benefit',
      durationLabel: 'Included Duration',
      validityLabel: 'Offer Validity',
      aboutTitle: 'Offer Overview',
      specsTitle: 'Vehicle Snapshot',
      includedTitle: 'Included Services',
      termsTitle: 'Offer Terms',
      bookCta: 'Book This Car',
      similarTitle: 'More Vehicles With Similar Offers',
      closeAria: 'Close offer details',
      galleryLabel: 'Vehicle Photo Gallery',
      zoomLabel: 'Zoom Photo',
      exitZoomLabel: 'Exit Zoom',
      zoomInLabel: 'Zoom In',
      zoomOutLabel: 'Zoom Out',
      prevImageAria: 'Previous photo',
      nextImageAria: 'Next photo',
    },
    terms: {
      kicker: 'Good to Know',
      title: 'Offers Terms & Conditions',
      subtitle: 'Clear guidelines explaining how promotional offers apply before confirming your reservation.',
      note: 'Final terms are governed by the official rental agreement in Riyadh.',
      items: [
        {
          id: 'validity',
          title: 'Offer Validity Period',
          content:
            'Each campaign window is set independently by Al-Montalaq First and updated seasonally.',
        },
        {
          id: 'vehicles',
          title: 'Eligible Vehicles & Classes',
          content:
            'Each offer applies to the listed model or category subject to live availability in Riyadh at the time of request.',
        },
        {
          id: 'duration',
          title: 'Required Rental Duration',
          content:
            'Weekly and monthly offer rates assume completion of the stated rental term; modified durations may adjust pricing.',
        },
        {
          id: 'eligibility',
          title: 'Eligibility Requirements',
          content:
            'Offers follow standard Al-Montalaq First rental policies, including valid licensing, identification, and coverage requirements.',
        },
        {
          id: 'fees',
          title: 'Additional Fees',
          content:
            'Optional upgrades such as extended coverage or extra mileage may carry separate fees disclosed at contract review.',
        },
        {
          id: 'combining',
          title: 'Combining Multiple Offers',
          content:
            'Promotional offers generally cannot be combined on the same contract unless explicitly stated by an official campaign.',
        },
      ],
    },
    finalCta: {
      title: 'Found the Right Offer for You?',
      description: 'Choose your vehicle and enjoy a refined rental experience with Al-Montalaq First in Riyadh.',
      cta: 'Browse Our Fleet',
      secondaryCta: 'Contact Us',
    },
    homeTeaser: {
      kicker: 'Al-Montalaq First Picks',
      title: 'Featured Offers for You',
      subtitle: 'A curated selection of offers designed to elevate your next journey.',
      cta: 'Explore All Offers',
      detailsCta: 'Offer Details',
    },
    footer: {
      about:
        'Al-Montalaq First Car Rental · Riyadh — delivering a reliable, refined driving experience backed by attentive service at every step.',
      copyright: '© 2027 Al-Montalaq First Car Rental. All rights reserved.',
    },
    offers: [
      {
        id: 'featured-flagship-suv',
        featured: true,
        category: 'monthly',
        categoryLabel: 'Monthly Offer',
        badge: 'Save 20%',
        title: 'Monthly Family & Executive SUV Offer',
        carName: 'Flagship Luxury SUV',
        carModel: 'SUV Class · Latest Model',
        shortDesc:
          'Generous cabin space and refined safety features paired with a clear discounted monthly rate for long journeys.',
        fullDesc:
          'This flagship offer combines effortless road presence with predictable monthly value—ready for family travel or executive commutes in Riyadh.',
        originalPrice: '9,500',
        discountedPrice: '7,600',
        discountPercent: 20,
        priceUnit: '/ month',
        duration: '30 Consecutive Days',
        validUntil: 'Available through month-end',
        image: featuredSuvImg,
        imageAlt: 'Metallic silver flagship luxury SUV in a light architectural studio',
        gallery: [
          { src: featuredSuvImg, alt: 'Metallic silver flagship luxury SUV front view' },
          { src: gallerySuvRearImg, alt: 'SUV rear three-quarter studio view' },
          { src: gallerySuvInteriorImg, alt: 'Spacious leather SUV cabin and panoramic sunroof' },
          { src: galleryDetailWheelImg, alt: 'Machined alloy wheel and LED matrix headlight detail' },
          { src: gallerySedanInteriorImg, alt: 'Digital instrument cockpit detail' },
        ],
        includedServices: [
          'Scheduled routine maintenance during contract',
          'Roadside assistance when needed',
          'Full multi-point inspection before handover',
          'Direct support from our Riyadh team',
        ],
        terms: [
          'Offer rate assumes a continuous 30-day rental commitment.',
          'Subject to live vehicle availability in Riyadh.',
          'Final terms are confirmed upon signing the official agreement.',
        ],
        specs: [
          { label: 'Class', value: 'Flagship SUV' },
          { label: 'Seats', value: '7 Passengers' },
          { label: 'Transmission', value: 'Automatic' },
          { label: 'Ideal for', value: 'Family & Travel' },
        ],
      },
      {
        id: 'daily-city-sedan',
        category: 'daily',
        categoryLabel: 'Daily Offer',
        badge: 'Most Popular',
        title: 'Everyday Riyadh City Commute',
        carName: 'Modern Compact Sedan',
        carModel: 'Refined Economy Class',
        shortDesc: 'Crisp, fuel-conscious sedan tailored for daily errands and smooth city driving.',
        fullDesc:
          'A practical daily option crafted for drivers seeking easy parking, comfortable seating, and transparent before-and-after pricing.',
        originalPrice: '200',
        discountedPrice: '170',
        discountPercent: 15,
        priceUnit: '/ day',
        duration: '1 – 3 Days',
        validUntil: 'Available now',
        image: cardEconomySedanImg,
        imageAlt: 'Satin white modern compact sedan in a clean light-gray studio',
        gallery: [
          { src: cardEconomySedanImg, alt: 'Satin white modern compact sedan front view' },
          { src: gallerySedanRearImg, alt: 'Sedan rear three-quarter studio view' },
          { src: gallerySedanInteriorImg, alt: 'Modern sedan cockpit and digital cluster' },
          { src: galleryDetailWheelImg, alt: 'Alloy wheel and LED matrix headlight detail' },
        ],
        includedServices: [
          'Prepared and sanitized prior to pickup',
          'Standard coverage per rental policy',
          'Fast direct pickup in Riyadh',
        ],
        terms: [
          'Extra days follow the standard rate noted in the final contract.',
          'Subject to live availability at booking confirmation.',
        ],
        specs: [
          { label: 'Class', value: 'Compact Sedan' },
          { label: 'Seats', value: '5 Passengers' },
          { label: 'Transmission', value: 'Automatic' },
          { label: 'Ideal for', value: 'City Driving' },
        ],
      },
      {
        id: 'weekly-midsize-sedan',
        category: 'weekly',
        categoryLabel: 'Weekly Offer',
        badge: 'Weekly Pick',
        title: 'Business Week & Weekend Escape',
        carName: 'Executive Midsize Sedan',
        carModel: 'Midnight Blue · Business Class',
        shortDesc: 'Balanced comfort and crisp styling with a clear discounted weekly rate.',
        fullDesc:
          'Built for multi-day business trips and extended weekends, pairing a quiet cabin with crisp executive aesthetics.',
        originalPrice: '1,650',
        discountedPrice: '1,390',
        discountPercent: 16,
        priceUnit: '/ week',
        duration: '7 Consecutive Days',
        validUntil: 'Open for advance booking',
        image: cardCamryImg,
        imageAlt: 'Deep midnight-blue modern midsize sedan inside a bright white studio',
        gallery: [
          { src: cardCamryImg, alt: 'Deep midnight-blue midsize sedan front view' },
          { src: gallerySedanRearImg, alt: 'Executive sedan rear LED light bar view' },
          { src: gallerySedanInteriorImg, alt: 'Dark leather executive interior cockpit' },
          { src: galleryDetailWheelImg, alt: 'Wheel and headlight studio detail' },
        ],
        includedServices: [
          'Full technical readiness check before handover',
          'Direct weekday support in Riyadh',
          'Comfortable touring interior setup',
        ],
        terms: [
          'Requires a 7-day rental duration to apply weekly pricing.',
          'Final inclusions confirmed upon pickup in Riyadh.',
        ],
        specs: [
          { label: 'Class', value: 'Midsize Sedan' },
          { label: 'Seats', value: '5 Passengers' },
          { label: 'Transmission', value: 'Automatic' },
          { label: 'Ideal for', value: 'Business Travel' },
        ],
      },
      {
        id: 'weekly-compact-suv',
        category: 'weekly',
        categoryLabel: 'Weekly Offer',
        badge: 'Save 18%',
        title: 'Elevated Crossover Week',
        carName: 'Sporty Compact Crossover',
        carModel: 'Graphite Metallic · New Model',
        shortDesc: 'Commanding view of the road and practical cargo space on a balanced weekly plan.',
        fullDesc:
          'Designed for small families and weekend explorers wanting crossover versatility without stepping up to a full-size SUV.',
        originalPrice: '2,100',
        discountedPrice: '1,720',
        discountPercent: 18,
        priceUnit: '/ week',
        duration: '7 Consecutive Days',
        validUntil: 'Seasonal offer',
        image: cardCompactSuvImg,
        imageAlt: 'Dark graphite metallic compact crossover SUV on a gray studio floor',
        gallery: [
          { src: cardCompactSuvImg, alt: 'Dark graphite compact crossover front view' },
          { src: gallerySuvRearImg, alt: 'Crossover rear three-quarter studio view' },
          { src: gallerySuvInteriorImg, alt: 'Spacious crossover cabin with glass roof' },
          { src: galleryDetailWheelImg, alt: 'Alloy wheel and LED lighting detail' },
        ],
        includedServices: [
          'Comprehensive safety check prior to release',
          'Flexible luggage space for trips',
          'Easy extension coordinated directly with our team',
        ],
        terms: [
          'Weekly discount applies to the full 7-day term.',
          'Optional add-ons confirmed upon booking request.',
        ],
        specs: [
          { label: 'Class', value: 'Compact SUV' },
          { label: 'Seats', value: '5 Passengers' },
          { label: 'Transmission', value: 'Automatic' },
          { label: 'Ideal for', value: 'City & Getaways' },
        ],
      },
      {
        id: 'special-executive-sedan',
        category: 'special',
        categoryLabel: 'Special Offer',
        badge: 'Corporate',
        title: 'Executive Hospitality Package',
        carName: 'Luxury Business Sedan',
        carModel: 'Champagne Silver · VIP Class',
        shortDesc: 'Quiet presence and tailored cabin comfort suited for key meetings and VIP hosting.',
        fullDesc:
          'A special-tier offer tailored to corporate hosting, airport greetings, and landmark occasions in Riyadh where presentation matters.',
        originalPrice: '780',
        discountedPrice: '650',
        discountPercent: 17,
        priceUnit: '/ day',
        duration: '2 – 5 Days',
        validUntil: 'Special package',
        image: cardExecutiveCoupeImg,
        imageAlt: 'Champagne-silver luxury executive sedan in a bright architectural showroom',
        gallery: [
          { src: cardExecutiveCoupeImg, alt: 'Champagne-silver luxury sedan front view' },
          { src: gallerySedanInteriorImg, alt: 'Luxury leather cockpit and console' },
          { src: gallerySedanRearImg, alt: 'Sleek sedan rear profile studio view' },
          { src: galleryDetailWheelImg, alt: 'Precision alloy wheel and LED detail' },
        ],
        includedServices: [
          'Priority detailing and handover preparation',
          'Direct corporate coordination support',
          'Suited for executive hosting & events',
        ],
        terms: [
          'Advance request recommended to verify executive class availability.',
          'Special requests coordinated directly with Al-Montalaq First.',
        ],
        specs: [
          { label: 'Class', value: 'Executive Sedan' },
          { label: 'Seats', value: '5 Passengers' },
          { label: 'Transmission', value: 'Automatic' },
          { label: 'Ideal for', value: 'VIP & Corporate' },
        ],
      },
      {
        id: 'monthly-family-mpv',
        category: 'monthly',
        categoryLabel: 'Monthly Offer',
        badge: 'Family Value',
        title: 'Spacious Monthly Family Plan',
        carName: 'Luxury Family MPV',
        carModel: 'Pearl Black · 7 Seater',
        shortDesc: 'Effortless seating for family and luggage with a clear monthly offer rate.',
        fullDesc:
          'Created for larger households and group travel, highlighting clean before-and-after pricing transparency across a 30-day term.',
        originalPrice: '8,200',
        discountedPrice: '6,900',
        discountPercent: 16,
        priceUnit: '/ month',
        duration: '30 Days',
        validUntil: 'Through month-end',
        image: cardFamilyVanImg,
        imageAlt: 'Pearl-black luxury family minivan inside a modern bright studio',
        gallery: [
          { src: cardFamilyVanImg, alt: 'Pearl-black luxury family MPV front view' },
          { src: gallerySuvInteriorImg, alt: 'Multi-row family cabin with rear climate controls' },
          { src: gallerySuvRearImg, alt: 'Rear three-quarter studio view' },
          { src: galleryDetailWheelImg, alt: 'Alloy wheel and LED matrix detail' },
        ],
        includedServices: [
          'Wide seating with rear climate comfort',
          'Routine follow-up during the contract',
          'Prepared for long family journeys',
        ],
        terms: [
          'Standard coverage applies; add-ons clarified during booking.',
          'Monthly rate requires a full 30-day term.',
        ],
        specs: [
          { label: 'Class', value: 'Family MPV' },
          { label: 'Seats', value: '7 Passengers' },
          { label: 'Transmission', value: 'Automatic' },
          { label: 'Ideal for', value: 'Large Families' },
        ],
      },
      {
        id: 'special-sport-sedan',
        category: 'special',
        categoryLabel: 'Special Offer',
        badge: 'Special Edition',
        title: 'Refined Sport Driving Experience',
        carName: 'Performance Sport Sedan',
        carModel: 'Emerald Slate · Special Class',
        shortDesc: 'Dynamic silhouette and crisp handling curated for memorable weekend drives.',
        fullDesc:
          'Adds bold character to your weekend with clear visual hierarchy between original price, offer price, and included term.',
        originalPrice: '620',
        discountedPrice: '520',
        discountPercent: 16,
        priceUnit: '/ day',
        duration: '1 – 4 Days',
        validUntil: 'Limited availability',
        image: cardSportSedanImg,
        imageAlt: 'Emerald-slate metallic sport sedan inside a bright minimalist studio',
        gallery: [
          { src: cardSportSedanImg, alt: 'Emerald-slate sport sedan front view' },
          { src: gallerySedanRearImg, alt: 'Dynamic sedan rear profile studio view' },
          { src: gallerySedanInteriorImg, alt: 'Sport-trimmed digital cockpit interior' },
          { src: galleryDetailWheelImg, alt: 'Turbine wheel and LED headlight macro detail' },
        ],
        includedServices: [
          'Safety and performance inspection before handover',
          'Detailed exterior & interior presentation',
          'Direct assistance from our Riyadh team',
        ],
        terms: [
          'Subject to special-class eligibility rules set by Al-Montalaq First.',
          'Live availability confirmed when submitting your request.',
        ],
        specs: [
          { label: 'Class', value: 'Sport Sedan' },
          { label: 'Seats', value: '5 Passengers' },
          { label: 'Transmission', value: 'Automatic' },
          { label: 'Ideal for', value: 'Weekend Drives' },
        ],
      },
    ],
  },
};

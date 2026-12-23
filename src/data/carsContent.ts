import hatchWhiteImg from '../assets/images/fleet_economy_hatch_white_1797892337052.jpg';
import economyGrayImg from '../assets/images/fleet_economy_sedan_gray_1797892339802.jpg';
import midsizeSilverImg from '../assets/images/fleet_midsize_sedan_silver_1797892337072.jpg';
import crossoverNavyImg from '../assets/images/fleet_crossover_suv_navy_1797892337400.jpg';
import fullsizeSuvPearlImg from '../assets/images/fleet_fullsize_suv_pearl_1797892336092.jpg';
import luxuryObsidianImg from '../assets/images/fleet_luxury_sedan_obsidian_1797892337340.jpg';
import businessBlueImg from '../assets/images/offer_card_camry_1797886972498.jpg';
import familyVanBlackImg from '../assets/images/offer_card_family_van_1797886995590.jpg';
import executiveSilverImg from '../assets/images/offer_card_executive_coupe_1797886993852.jpg';
import gallerySedanInteriorImg from '../assets/images/gallery_sedan_interior_1797888632142.jpg';
import gallerySedanRearImg from '../assets/images/gallery_sedan_rear_1797888631797.jpg';
import gallerySuvInteriorImg from '../assets/images/gallery_suv_interior_1797888633079.jpg';
import gallerySuvRearImg from '../assets/images/gallery_suv_rear_1797888633376.jpg';
import galleryDetailWheelImg from '../assets/images/gallery_detail_wheel_1797888651395.jpg';

export type CarsLang = 'ar' | 'en';
export type CarCategory = 'all' | 'economy' | 'sedan' | 'suv' | 'family' | 'luxury';
export type CarSortKey = 'featured' | 'price-asc' | 'price-desc' | 'year-desc';
export type RentalPlan = 'daily' | 'weekly' | 'monthly';

export interface CarBranchAvailability {
  id: 'al-rehab' | 'palestine-st';
  name: string;
  available: boolean;
}

export interface CarItem {
  id: string;
  category: Exclude<CarCategory, 'all'>;
  categoryLabel: string;
  brand: string;
  name: string;
  trim: string;
  color: string;
  year: number;
  available: boolean;
  featuredRank: number;
  dailyPrice: number;
  weeklyPrice: number;
  monthlyPrice: number;
  seats: number;
  bags: number;
  doors: number;
  transmission: string;
  fuel: string;
  engine: string;
  drive: string;
  description: string;
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  features: string[];
  requirements: string[];
  branches: CarBranchAvailability[];
}

export interface CarsDictionary {
  dir: 'rtl' | 'ltr';
  currencyLabel: string;
  header: {
    kicker: string;
    title: string;
    subtitle: string;
    previewNote: string;
  };
  controls: {
    searchPlaceholder: string;
    searchAria: string;
    clearSearchAria: string;
    availableOnly: string;
    sortLabel: string;
    sortOptions: { id: CarSortKey; label: string }[];
    resultsCount: (count: number) => string;
    compareToggle: string;
    compareSelected: string;
    compareMaxNotice: string;
    resetAll: string;
    emptyTitle: string;
    emptySubtitle: string;
  };
  categories: { id: CarCategory; label: string }[];
  card: {
    availableLabel: string;
    unavailableLabel: string;
    seatsLabel: (n: number) => string;
    bagsLabel: (n: number) => string;
    perDay: string;
    perWeek: string;
    perMonth: string;
    detailsCta: string;
    bookCta: string;
    notifyCta: string;
  };
  details: {
    backLabel: string;
    previewNote: string;
    galleryLabel: string;
    zoomLabel: string;
    exitZoomLabel: string;
    prevImageAria: string;
    nextImageAria: string;
    planTitle: string;
    plans: { id: RentalPlan; label: string; unitLabel: string; pluralUnit: string }[];
    durationLabel: string;
    estimatedTotalLabel: string;
    branchesTitle: string;
    branchReady: string;
    branchBooked: string;
    specsTitle: string;
    specLabels: {
      engine: string;
      transmission: string;
      fuel: string;
      drive: string;
      seats: string;
      bags: string;
      year: string;
      color: string;
    };
    featuresTitle: string;
    requirementsTitle: string;
    bookNowCta: string;
    requestBranchContactCta: string;
    compareCta: string;
    comparedCta: string;
  };
  booking: {
    title: string;
    subtitle: string;
    branchLabel: string;
    pickupDateLabel: string;
    returnDateLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    summaryTotalLabel: string;
    summaryDaysLabel: (days: number) => string;
    submitCta: string;
    cancelCta: string;
    validationError: string;
    dateError: string;
    successTitle: string;
    successDesc: string;
    successRefLabel: string;
    backToCarCta: string;
    backToFleetCta: string;
  };
  compare: {
    barTitle: (count: number) => string;
    openBtn: string;
    clearBtn: string;
    modalTitle: string;
    modalSubtitle: string;
    backLabel: string;
    removeAria: string;
    needMoreHint: string;
    rows: {
      category: string;
      year: string;
      daily: string;
      weekly: string;
      monthly: string;
      seats: string;
      bags: string;
      transmission: string;
      fuel: string;
      engine: string;
      drive: string;
      availability: string;
    };
  };
  footer: {
    about: string;
    copyright: string;
  };
  cars: CarItem[];
}

const formatArCount = (n: number, singular: string, dual: string, plural: string) => {
  if (n === 1) return singular;
  if (n === 2) return dual;
  if (n >= 3 && n <= 10) return `${n} ${plural}`;
  return `${n} ${singular}`;
};

export const CARS_CONTENT: Record<CarsLang, CarsDictionary> = {
  ar: {
    dir: 'rtl',
    currencyLabel: 'ر.س',
    header: {
      kicker: 'أسطول المنطلق الأول · الرياض',
      title: 'استكشف أسطول السيارات',
      subtitle:
        'تشكيلة منتقاة من السيارات الحديثة المفحوصة بالكامل لتناسب تنقلاتك اليومية، رحلات العمل، والسفر العائلي بكل راحة وثقة.',
      previewNote: 'تُؤكد الأسعار والتوافر الفعلي مباشرة عند إتمام الطلب لدى المنطلق الأول بالرياض.',
    },
    controls: {
      searchPlaceholder: 'ابحث باسم السيارة، الفئة، أو سنة الموديل...',
      searchAria: 'البحث في أسطول السيارات',
      clearSearchAria: 'مسح البحث',
      availableOnly: 'المتاحة فقط',
      sortLabel: 'الترتيب',
      sortOptions: [
        { id: 'featured', label: 'الأكثر طلباً' },
        { id: 'price-asc', label: 'السعر: من الأقل' },
        { id: 'price-desc', label: 'السعر: من الأعلى' },
        { id: 'year-desc', label: 'الأحدث موديلاً' },
      ],
      resultsCount: (count) =>
        count === 0
          ? 'لا توجد سيارات مطابقة'
          : count === 1
            ? 'سيارة واحدة'
            : count === 2
              ? 'سيارتان'
              : count <= 10
                ? `${count} سيارات`
                : `${count} سيارة`,
      compareToggle: 'مقارنة',
      compareSelected: 'محددة للمقارنة',
      compareMaxNotice: 'يمكن مقارنة 3 سيارات كحد أقصى في نفس الوقت',
      resetAll: 'إعادة ضبط الفلاتر',
      emptyTitle: 'لم نجد سيارات تطابق بحثك الحالي',
      emptySubtitle: 'جرّب تعديل كلمة البحث أو اختيار فئة أخرى لاستعراض بقية أسطول المنطلق الأول.',
    },
    categories: [
      { id: 'all', label: 'كل الأسطول' },
      { id: 'luxury', label: 'فاخرة' },
      { id: 'suv', label: 'دفع رباعي' },
      { id: 'sedan', label: 'سيدان' },
      { id: 'family', label: 'عائلية' },
      { id: 'economy', label: 'اقتصادية' },
    ],
    card: {
      availableLabel: 'متاحة الآن',
      unavailableLabel: 'محجوزة حالياً',
      seatsLabel: (n) => formatArCount(n, 'راكب', 'راكبان', 'ركاب'),
      bagsLabel: (n) => formatArCount(n, 'حقيبة', 'حقيبتان', 'حقائب'),
      perDay: 'يومياً',
      perWeek: 'أسبوعياً',
      perMonth: 'شهرياً',
      detailsCta: 'التفاصيل',
      bookCta: 'احجز الآن',
      notifyCta: 'استفسار',
    },
    details: {
      backLabel: 'العودة إلى السيارات',
      previewNote: 'الأسعار والتوافر قابلة للتأكيد النهائي عند استلام الطلب من فريقنا في الرياض.',
      galleryLabel: 'معرض صور السيارة',
      zoomLabel: 'تكبير الصورة',
      exitZoomLabel: 'خروج من التكبير',
      prevImageAria: 'الصورة السابقة',
      nextImageAria: 'الصورة التالية',
      planTitle: 'اختر خطة التأجير',
      plans: [
        { id: 'daily', label: 'يومي', unitLabel: 'يوم', pluralUnit: 'أيام' },
        { id: 'weekly', label: 'أسبوعي', unitLabel: 'أسبوع', pluralUnit: 'أسابيع' },
        { id: 'monthly', label: 'شهري', unitLabel: 'شهر', pluralUnit: 'أشهر' },
      ],
      durationLabel: 'المدة',
      estimatedTotalLabel: 'التكلفة التقديرية',
      branchesTitle: 'مكان الاستلام',
      branchReady: 'متاحة للاستلام',
      branchBooked: 'غير متاحة حالياً',
      specsTitle: 'المواصفات الفنية',
      specLabels: {
        engine: 'المحرك',
        transmission: 'ناقل الحركة',
        fuel: 'الوقود',
        drive: 'نظام الدفع',
        seats: 'المقاعد',
        bags: 'سعة الحقائب',
        year: 'سنة الموديل',
        color: 'اللون الخارجي',
      },
      featuresTitle: 'التجهيزات والمزايا',
      requirementsTitle: 'متطلبات الاستئجار',
      bookNowCta: 'متابعة طلب الحجز',
      requestBranchContactCta: 'تواصل معنا للاستفسار',
      compareCta: 'أضف للمقارنة',
      comparedCta: 'مضافة للمقارنة',
    },
    booking: {
      title: 'طلب حجز سيارة',
      subtitle: 'املأ تفاصيل رحلتك لعرض ملخص التكلفة التقديري وتجهيز الطلب بالرياض.',
      branchLabel: 'موقع الاستلام',
      pickupDateLabel: 'تاريخ الاستلام',
      returnDateLabel: 'تاريخ الإرجاع',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'أدخل اسمك الكامل',
      phoneLabel: 'رقم الجوال',
      phonePlaceholder: '05X XXX XXXX',
      notesLabel: 'ملاحظات إضافية (اختياري)',
      notesPlaceholder: 'مثال: وقت الاستلام المفضل أو طلب مقعد أطفال',
      summaryTotalLabel: 'الإجمالي التقديري',
      summaryDaysLabel: (days) =>
        days === 1 ? 'لمدة يوم واحد' : days === 2 ? 'لمدة يومين' : days <= 10 ? `لمدة ${days} أيام` : `لمدة ${days} يوماً`,
      submitCta: 'تجهيز ملخص الطلب',
      cancelCta: 'رجوع للتفاصيل',
      validationError: 'يرجى إدخال الاسم الكامل ورقم الجوال.',
      dateError: 'يرجى اختيار تاريخ إرجاع بعد تاريخ الاستلام.',
      successTitle: 'تم تجهيز ملخص طلب الحجز بنجاح',
      successDesc:
        'يمكنك التواصل معنا مباشرة بالرياض لإتمام تأكيد الاستلام بنفس البيانات أدناه.',
      successRefLabel: 'الرقم المرجعي للطلب',
      backToCarCta: 'العودة لتفاصيل السيارة',
      backToFleetCta: 'تصفح بقية الأسطول',
    },
    compare: {
      barTitle: (count) =>
        count === 1 ? 'سيارة واحدة محددة للمقارنة' : count === 2 ? 'سيارتان محددتان للمقارنة' : `${count} سيارات محددة للمقارنة`,
      openBtn: 'عرض المقارنة',
      clearBtn: 'إلغاء التحديد',
      modalTitle: 'مقارنة السيارات جنباً إلى جنب',
      modalSubtitle: 'قارن الأسعار والمواصفات الفنية لاختيار السيارة الأنسب لرحلتك.',
      backLabel: 'العودة إلى الأسطول',
      removeAria: 'إزالة من المقارنة',
      needMoreHint: 'أضف سيارة أخرى على الأقل لتكتمل المقارنة.',
      rows: {
        category: 'الفئة',
        year: 'الموديل',
        daily: 'السعر اليومي',
        weekly: 'السعر الأسبوعي',
        monthly: 'السعر الشهري',
        seats: 'المقاعد',
        bags: 'سعة الحقائب',
        transmission: 'ناقل الحركة',
        fuel: 'نوع الوقود',
        engine: 'المحرك',
        drive: 'نظام الدفع',
        availability: 'الحالة',
      },
    },
    footer: {
      about:
        'المنطلق الأول لتأجير السيارات · الرياض — نقدم تجربة قيادة موثوقة وراقية بأسطول متنوع وخدمة عملاء مباشرة.',
      copyright: '© 2027 المنطلق الأول لتأجير السيارات · Al-Montalaq First — جميع الحقوق محفوظة.',
    },
    cars: [
      {
        id: 'economy-hatch-white',
        category: 'economy',
        categoryLabel: 'اقتصادية',
        brand: 'فولكس فاجن',
        name: 'هاتشباك اقتصادية عصرية',
        trim: 'الفئة الذكية · موفرة للوقود',
        color: 'أبيض لؤلؤي',
        year: 2025,
        available: true,
        featuredRank: 1,
        dailyPrice: 145,
        weeklyPrice: 890,
        monthlyPrice: 3250,
        seats: 5,
        bags: 2,
        doors: 5,
        transmission: 'أوتوماتيك',
        fuel: 'بنزين',
        engine: '1.5 لتر 4 سلندر',
        drive: 'دفع أمامي',
        description:
          'خيار عملي وأنيق مثالي للمشاوير اليومية داخل المدينة وسهولة الركن، مع استهلاك منخفض للوقود وتجهيزات أمان حديثة.',
        image: hatchWhiteImg,
        imageAlt: 'سيارة هاتشباك اقتصادية بيضاء لؤلؤية في استوديو عرض فاتح',
        gallery: [
          { src: hatchWhiteImg, alt: 'منظر أمامي جانبي لهاتشباك اقتصادية بيضاء' },
          { src: gallerySedanRearImg, alt: 'تفاصيل الواجهة الخلفية والإضاءة LED' },
          { src: gallerySedanInteriorImg, alt: 'المقصورة الأمامية والشاشة الرقمية' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل الجنوط المعدنية والمصابيح' },
        ],
        features: [
          'شاشة وسطية تدعم Apple CarPlay وAndroid Auto',
          'كاميرا خلفية وحساسات اصطفاف',
          'تكييف إلكتروني فعال للمدينة',
          'نظام تثبيت السرعة ومساعدة صعود المرتفعات',
          'دخول ذكي وتشغيل بزر',
        ],
        requirements: [
          'رخصة قيادة سارية المفعول',
          'هوية وطنية أو إقامة سارية',
          'مبلغ التأمين وفق سياسة المنطلق الأول عند الاستلام',
        ],
        branches: [
          { id: 'al-rehab', name: 'مقر الرياض الرئيسي', available: true },
          { id: 'palestine-st', name: 'مقر الرياض الرئيسي', available: true },
        ],
      },
      {
        id: 'economy-sedan-gray',
        category: 'economy',
        categoryLabel: 'اقتصادية',
        brand: 'هوندا',
        name: 'سيدان مدمجة للمدينة',
        trim: 'فئة كومفورت · اقتصادية متوازنة',
        color: 'رمادي تيتانيوم',
        year: 2025,
        available: true,
        featuredRank: 3,
        dailyPrice: 165,
        weeklyPrice: 1020,
        monthlyPrice: 3690,
        seats: 5,
        bags: 3,
        doors: 4,
        transmission: 'أوتوماتيك',
        fuel: 'بنزين',
        engine: '1.6 لتر 4 سلندر',
        drive: 'دفع أمامي',
        description:
          'تجمع بين الاعتمادية وسلاسة القيادة وصندوق أمتعة رحب، ما يجعلها خياراً ممتازاً للتنقل اليومي ورحلات العمل القصيرة.',
        image: economyGrayImg,
        imageAlt: 'سيارة سيدان مدمجة رمادي تيتانيوم داخل استوديو عرض فاتح',
        gallery: [
          { src: economyGrayImg, alt: 'منظر أمامي جانبي لسيدان مدمجة رمادية' },
          { src: gallerySedanRearImg, alt: 'منظر خلفي جانبي لفئة السيدان' },
          { src: gallerySedanInteriorImg, alt: 'مقصورة القيادة والمقاعد المريحة' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل العجلات والإضاءة الأمامية' },
        ],
        features: [
          'فتحات تكييف خلفية لراحة الركاب',
          'كاميرا رؤية خلفية واضحة',
          'بلوتوث ومنفذا USB-C للشحن السريع',
          'وسائد هوائية متعددة ونظام ثبات إلكتروني',
        ],
        requirements: [
          'رخصة قيادة سارية المفعول',
          'هوية وطنية أو إقامة سارية',
          'الالتزام بسياسة الكيلومترات اليومية المعتمدة',
        ],
        branches: [
          { id: 'al-rehab', name: 'مقر الرياض الرئيسي', available: true },
          { id: 'palestine-st', name: 'مقر الرياض الرئيسي', available: false },
        ],
      },
      {
        id: 'sedan-midsize-silver',
        category: 'sedan',
        categoryLabel: 'سيدان',
        brand: 'فولفو',
        name: 'سيدان متوسطة تنفيذية',
        trim: 'فئة إكزكيوتيف · حضور راقٍ',
        color: 'فضي معدني',
        year: 2026,
        available: true,
        featuredRank: 2,
        dailyPrice: 245,
        weeklyPrice: 1520,
        monthlyPrice: 5450,
        seats: 5,
        bags: 3,
        doors: 4,
        transmission: 'أوتوماتيك',
        fuel: 'هايبرد',
        engine: '2.0 لتر هايبرد',
        drive: 'دفع أمامي',
        description:
          'سيدان تنفيذية هادئة وموفرة بنظام هايبرد متطور، توفر ثباتاً ممتازاً على الطرق السريعة ومقصورة مجهزة لأطول الرحلات.',
        image: midsizeSilverImg,
        imageAlt: 'سيارة سيدان متوسطة تنفيذية فضية معدنية داخل استوديو عرض أبيض',
        gallery: [
          { src: midsizeSilverImg, alt: 'منظر أمامي جانبي لسيدان متوسطة فضية' },
          { src: gallerySedanRearImg, alt: 'منظر خلفي وإضاءة LED ممتدة' },
          { src: gallerySedanInteriorImg, alt: 'لوحة عدادات رقمية ومقاعد جلدية فاخرة' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل الجنوط الرياضية والإضاءة' },
        ],
        features: [
          'مقاعد جلدية بتعديل كهربائي وتهوية أمامية',
          'رادار أمامي وتنبيه الخروج عن المسار',
          'شاشة لمس عالية الدقة ونظام صوتي نقي',
          'إضاءة أمامية LED متكيفة',
          'شاحن لاسلكي للهواتف الذكية',
        ],
        requirements: [
          'رخصة قيادة سارية المفعول',
          'هوية وطنية أو إقامة سارية',
          'الالتزام بعمر القيادة المعتمد للفئة المتوسطة',
        ],
        branches: [
          { id: 'al-rehab', name: 'مقر الرياض الرئيسي', available: true },
          { id: 'palestine-st', name: 'مقر الرياض الرئيسي', available: true },
        ],
      },
      {
        id: 'sedan-business-blue',
        category: 'sedan',
        categoryLabel: 'سيدان',
        brand: 'تويوتا',
        name: 'سيدان الأعمال الكحلية',
        trim: 'فئة الأعمال · قيادة متزنة',
        color: 'أزرق كحلي',
        year: 2025,
        available: true,
        featuredRank: 5,
        dailyPrice: 230,
        weeklyPrice: 1410,
        monthlyPrice: 5100,
        seats: 5,
        bags: 3,
        doors: 4,
        transmission: 'أوتوماتيك',
        fuel: 'بنزين',
        engine: '2.5 لتر 4 سلندر',
        drive: 'دفع أمامي',
        description:
          'تصميم كلاسيكي حديث بلون كحلي فاخر يعكس أناقة المنطلق الأول، مع عزل صوتي متميز ومساحة مريحة للمقاعد الخلفية.',
        image: businessBlueImg,
        imageAlt: 'سيارة سيدان تنفيذية باللون الأزرق الكحلي في استوديو أبيض',
        gallery: [
          { src: businessBlueImg, alt: 'واجهة سيدان الأعمال الكحلية' },
          { src: gallerySedanRearImg, alt: 'تصميم خلفي أنيق وإضاءة LED' },
          { src: gallerySedanInteriorImg, alt: 'مقصورة داخلية رحبة ولوحة قيادة رقمية' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل العجلات الرياضية والمصابيح' },
        ],
        features: [
          'عزل صوتي محسن للرحلات الطويلة',
          'مراقبة النقطة العمياء',
          'تحكم مزدوج بدرجة الحرارة',
          'مثبت سرعة تفاعلي',
        ],
        requirements: [
          'رخصة قيادة سارية المفعول',
          'هوية وطنية أو إقامة سارية',
          'بطاقة بنكية أو تأمين مسترد حسب السياسة',
        ],
        branches: [
          { id: 'al-rehab', name: 'مقر الرياض الرئيسي', available: false },
          { id: 'palestine-st', name: 'مقر الرياض الرئيسي', available: true },
        ],
      },
      {
        id: 'suv-crossover-navy',
        category: 'suv',
        categoryLabel: 'دفع رباعي',
        brand: 'هيونداي',
        name: 'كروس أوفر رياضية مدمجة',
        trim: 'فئة ديناميك · مرونة المدينة والسفر',
        color: 'أزرق داكن معدني',
        year: 2026,
        available: true,
        featuredRank: 4,
        dailyPrice: 285,
        weeklyPrice: 1750,
        monthlyPrice: 6350,
        seats: 5,
        bags: 4,
        doors: 5,
        transmission: 'أوتوماتيك',
        fuel: 'بنزين',
        engine: '2.0 لتر تيربو',
        drive: 'دفع رباعي AWD',
        description:
          'ارتفاع مثالي عن الطريق ورؤية بانورامية واضحة مع نظام دفع رباعي يمنحك ثقة وثباتاً في مختلف الطرق والظروف.',
        image: crossoverNavyImg,
        imageAlt: 'سيارة كروس أوفر رياضية باللون الأزرق الداكن في استوديو عرض فاتح',
        gallery: [
          { src: crossoverNavyImg, alt: 'منظر أمامي جانبي لكروس أوفر رياضية زرقاء' },
          { src: gallerySuvRearImg, alt: 'منظر خلفي جانبي لفئة الدفع الرباعي' },
          { src: gallerySuvInteriorImg, alt: 'مقصورة داخلية رحبة وسقف بانورامي' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل الجنوط والمصابيح الأمامية' },
        ],
        features: [
          'نظام دفع رباعي ذكي مع وضعيات قيادة متعددة',
          'كاميرا محيطية 360 درجة',
          'فتحة سقف بانورامية كهربائية',
          'صندوق أمتعة كهربائي واسع',
          'نظام الحفاظ على المسار ومراقبة النقطة العمياء',
        ],
        requirements: [
          'رخصة قيادة سارية المفعول',
          'هوية وطنية أو إقامة سارية',
          'الالتزام بعقد التأجير وشروط السلامة على الطرق',
        ],
        branches: [
          { id: 'al-rehab', name: 'مقر الرياض الرئيسي', available: true },
          { id: 'palestine-st', name: 'مقر الرياض الرئيسي', available: true },
        ],
      },
      {
        id: 'suv-fullsize-pearl',
        category: 'suv',
        categoryLabel: 'دفع رباعي',
        brand: 'لكزس',
        name: 'دفع رباعي فاخر كامل الحجم',
        trim: 'فئة بلاتينيوم · 7 مقاعد',
        color: 'أبيض لؤلؤي',
        year: 2026,
        available: true,
        featuredRank: 6,
        dailyPrice: 495,
        weeklyPrice: 3050,
        monthlyPrice: 10900,
        seats: 7,
        bags: 5,
        doors: 5,
        transmission: 'أوتوماتيك',
        fuel: 'بنزين',
        engine: '3.5 لتر توين تيربو V6',
        drive: 'دفع رباعي 4WD',
        description:
          'قمة الرحابة والفخامة للعائلات الكبيرة والرحلات الطويلة، بقوة عالية وتجهيزات أمان متكاملة ومقصورة هادئة من الدرجة الأولى.',
        image: fullsizeSuvPearlImg,
        imageAlt: 'سيارة دفع رباعي فاخرة كاملة الحجم باللون الأبيض اللؤلؤي في استوديو عرض',
        gallery: [
          { src: fullsizeSuvPearlImg, alt: 'منظر أمامي جانبي لدفع رباعي فاخر أبيض' },
          { src: gallerySuvRearImg, alt: 'منظر خلفي جانبي للسيارة العائلية الفاخرة' },
          { src: gallerySuvInteriorImg, alt: 'مقاعد جلدية فاخرة وسقف بانورامي' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل العجلات الكبيرة والإضاءة' },
        ],
        features: [
          'مقصورة ثلاث صفوف تتسع لـ 7 ركاب براحة تامة',
          'تكييف ثلاثي المناطق مع تحكم خلفي مستقل',
          'ثلاجة مدمجة في الكونسول الوسطي',
          'نظام تعليق متطور لثبات وراحة فائقة',
          'شاشات ترفيه خلفية ونظام صوتي فاخر',
        ],
        requirements: [
          'رخصة قيادة سارية المفعول',
          'هوية وطنية أو إقامة سارية',
          'تغطية تأمينية متوافقة مع الفئات الفاخرة',
        ],
        branches: [
          { id: 'al-rehab', name: 'مقر الرياض الرئيسي', available: true },
          { id: 'palestine-st', name: 'مقر الرياض الرئيسي', available: true },
        ],
      },
      {
        id: 'family-van-black',
        category: 'family',
        categoryLabel: 'عائلية',
        brand: 'كيا',
        name: 'فان عائلي فاخر واسع',
        trim: 'فئة لاونج · 7 مقاعد رحبة',
        color: 'أسود لؤلؤي',
        year: 2025,
        available: true,
        featuredRank: 7,
        dailyPrice: 360,
        weeklyPrice: 2240,
        monthlyPrice: 7950,
        seats: 7,
        bags: 6,
        doors: 5,
        transmission: 'أوتوماتيك',
        fuel: 'بنزين',
        engine: '3.5 لتر V6',
        drive: 'دفع أمامي',
        description:
          'مصممة خصيصاً لراحة العائلة والمجموعات مع أبواب منزلقة كهربائياً ومساحة استثنائية للأمتعة في السفر والتنقلات الطويلة.',
        image: familyVanBlackImg,
        imageAlt: 'فان عائلي فاخر باللون الأسود اللؤلؤي في استوديو حديث مضاء',
        gallery: [
          { src: familyVanBlackImg, alt: 'واجهة فان عائلي فاخر باللون الأسود' },
          { src: gallerySuvInteriorImg, alt: 'مقصورة رحبة ومقاعد مستقلة مريحة' },
          { src: gallerySuvRearImg, alt: 'مساحة تحميل خلفية عملية وواسعة' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل العجلات والمصابيح الحديثة' },
        ],
        features: [
          'أبواب جانبية منزلقة كهربائياً',
          'مساحة استيعاب حتى 6 حقائب سفر كبيرة',
          'مقاعد وسطية مستقلة مريحة وقابلة للإمالة',
          'ستائر جانبية ومنافذ شحن لجميع الصفوف',
        ],
        requirements: [
          'رخصة قيادة سارية المفعول',
          'هوية وطنية أو إقامة سارية',
          'مبلغ التأمين المعتمد عند توقيع العقد',
        ],
        branches: [
          { id: 'al-rehab', name: 'مقر الرياض الرئيسي', available: true },
          { id: 'palestine-st', name: 'مقر الرياض الرئيسي', available: false },
        ],
      },
      {
        id: 'luxury-executive-silver',
        category: 'luxury',
        categoryLabel: 'فاخرة',
        brand: 'جينيسيس',
        name: 'سيدان فاخرة للأعمال',
        trim: 'فئة VIP · استقبال الشخصيات',
        color: 'فضي شامبين',
        year: 2026,
        available: false,
        featuredRank: 9,
        dailyPrice: 640,
        weeklyPrice: 3950,
        monthlyPrice: 13800,
        seats: 5,
        bags: 3,
        doors: 4,
        transmission: 'أوتوماتيك',
        fuel: 'بنزين',
        engine: '3.0 لتر تيربو',
        drive: 'دفع خلفي',
        description:
          'حضور راقٍ ومقصورة فخمة هادئة مخصصة للاجتماعات المهمة، المناسبات الخاصة، وخدمات استقبال ضيوف الشركات.',
        image: executiveSilverImg,
        imageAlt: 'سيارة سيدان فاخرة بلون فضي شامبين داخل صالة عرض راقية',
        gallery: [
          { src: executiveSilverImg, alt: 'واجهة سيدان فاخرة بلون فضي شامبين' },
          { src: gallerySedanInteriorImg, alt: 'مقصورة فاخرة وشاشة وسطية متكاملة' },
          { src: gallerySedanRearImg, alt: 'تصميم خلفي أنيق وإضاءة LED' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل الجنوط المعدنية الفاخرة' },
        ],
        features: [
          'مقاعد جلد نابا مع خاصية التدليك والتدفئة',
          'إضاءة محيطية داخلية متعددة الألوان',
          'نظام صوتي محيطي فائق النقاء',
          'أبواب إغلاق ناعم وزجاج عازل للصوت والحرارة',
        ],
        requirements: [
          'رخصة قيادة سارية المفعول',
          'هوية وطنية أو إقامة سارية',
          'بطاقة ائتمانية وتأمين الفئة الفاخرة',
        ],
        branches: [
          { id: 'al-rehab', name: 'مقر الرياض الرئيسي', available: false },
          { id: 'palestine-st', name: 'مقر الرياض الرئيسي', available: false },
        ],
      },
      {
        id: 'luxury-flagship-obsidian',
        category: 'luxury',
        categoryLabel: 'فاخرة',
        brand: 'مرسيدس',
        name: 'سيدان القمة الفاخرة',
        trim: 'فئة النخبة · فخامة بلا حدود',
        color: 'أسود أوبسيديان',
        year: 2026,
        available: true,
        featuredRank: 8,
        dailyPrice: 890,
        weeklyPrice: 5400,
        monthlyPrice: 18900,
        seats: 5,
        bags: 4,
        doors: 4,
        transmission: 'أوتوماتيك',
        fuel: 'بنزين',
        engine: '3.0 لتر تيربو هايبرد',
        drive: 'دفع رباعي AWD',
        description:
          'أعلى مستوى من الفخامة والراحة في أسطول المنطلق الأول، بهندسة صوتية استثنائية ومقصورة خلفية تنفيذية تليق بأرقى المناسبات.',
        image: luxuryObsidianImg,
        imageAlt: 'سيارة سيدان قمة فاخرة باللون الأسود اللامع في استوديو عرض فاخر',
        gallery: [
          { src: luxuryObsidianImg, alt: 'منظر أمامي جانبي لسيدان القمة الفاخرة باللون الأسود' },
          { src: gallerySedanInteriorImg, alt: 'مقصورة القيادة الرقمية والتطعيمات الفاخرة' },
          { src: gallerySedanRearImg, alt: 'واجهة خلفية مهيبة بإضاءة LED دقيقة' },
          { src: galleryDetailWheelImg, alt: 'تفاصيل العجلات متعددة الأذرع والإضاءة' },
        ],
        features: [
          'مقاعد خلفية تنفيذية قابلة للإمالة مع مسند قدم',
          'نظام تعليق هوائي ذكي لامتصاص الاهتزازات',
          'مساعد قيادة متكامل ورؤية ليلية',
          'سقف بانورامي مع تظليل إلكتروني',
          'خدمة تجهيز وتلميع خاص قبل التسليم',
        ],
        requirements: [
          'رخصة قيادة سارية المفعول',
          'هوية وطنية أو إقامة سارية',
          'بطاقة ائتمانية والتأمين الخاص بفئة النخبة',
        ],
        branches: [
          { id: 'al-rehab', name: 'مقر الرياض الرئيسي', available: true },
          { id: 'palestine-st', name: 'مقر الرياض الرئيسي', available: true },
        ],
      },
    ],
  },
  en: {
    dir: 'ltr',
    currencyLabel: 'SAR',
    header: {
      kicker: 'Al-Montalaq First Fleet · Riyadh',
      title: 'Explore Our Fleet',
      subtitle:
        'A curated selection of modern, inspected vehicles tailored for daily city drives, business trips, and refined family travel.',
      previewNote: 'Final rates and availability are confirmed directly upon booking in Riyadh.',
    },
    controls: {
      searchPlaceholder: 'Search by car name, category, or model year...',
      searchAria: 'Search fleet vehicles',
      clearSearchAria: 'Clear search',
      availableOnly: 'Available only',
      sortLabel: 'Sort',
      sortOptions: [
        { id: 'featured', label: 'Most Popular' },
        { id: 'price-asc', label: 'Price: Low to High' },
        { id: 'price-desc', label: 'Price: High to Low' },
        { id: 'year-desc', label: 'Newest Model' },
      ],
      resultsCount: (count) =>
        count === 0 ? 'No matching vehicles' : count === 1 ? '1 vehicle' : `${count} vehicles`,
      compareToggle: 'Compare',
      compareSelected: 'Selected',
      compareMaxNotice: 'You can compare up to 3 vehicles at once',
      resetAll: 'Reset filters',
      emptyTitle: 'No vehicles match your current filters',
      emptySubtitle: 'Try clearing your search keyword or switching to another category.',
    },
    categories: [
      { id: 'all', label: 'All Fleet' },
      { id: 'luxury', label: 'Luxury' },
      { id: 'suv', label: 'SUV' },
      { id: 'sedan', label: 'Sedan' },
      { id: 'family', label: 'Family' },
      { id: 'economy', label: 'Economy' },
    ],
    card: {
      availableLabel: 'Available now',
      unavailableLabel: 'Currently booked',
      seatsLabel: (n) => `${n} seats`,
      bagsLabel: (n) => `${n} bags`,
      perDay: '/ day',
      perWeek: '/ week',
      perMonth: '/ month',
      detailsCta: 'Details',
      bookCta: 'Book Now',
      notifyCta: 'Inquire',
    },
    details: {
      backLabel: 'Back to Fleet',
      previewNote: 'Final specs, rates, and availability are confirmed directly by our Riyadh team.',
      galleryLabel: 'Vehicle photo gallery',
      zoomLabel: 'Zoom Photo',
      exitZoomLabel: 'Exit Zoom',
      prevImageAria: 'Previous photo',
      nextImageAria: 'Next photo',
      planTitle: 'Select Rental Plan',
      plans: [
        { id: 'daily', label: 'Daily', unitLabel: 'day', pluralUnit: 'days' },
        { id: 'weekly', label: 'Weekly', unitLabel: 'week', pluralUnit: 'weeks' },
        { id: 'monthly', label: 'Monthly', unitLabel: 'month', pluralUnit: 'months' },
      ],
      durationLabel: 'Duration',
      estimatedTotalLabel: 'Estimated Total',
      branchesTitle: 'Pickup Location',
      branchReady: 'Ready for pickup',
      branchBooked: 'Unavailable now',
      specsTitle: 'Technical Specifications',
      specLabels: {
        engine: 'Engine',
        transmission: 'Transmission',
        fuel: 'Fuel Type',
        drive: 'Drivetrain',
        seats: 'Seating',
        bags: 'Luggage',
        year: 'Model Year',
        color: 'Exterior Color',
      },
      featuresTitle: 'Features & Equipment',
      requirementsTitle: 'Rental Requirements',
      bookNowCta: 'Continue Booking Request',
      requestBranchContactCta: 'Contact Us to Inquire',
      compareCta: 'Add to Compare',
      comparedCta: 'In Comparison',
    },
    booking: {
      title: 'Vehicle Booking Request',
      subtitle: 'Complete your trip details to calculate an estimated summary in Riyadh.',
      branchLabel: 'Pickup Location',
      pickupDateLabel: 'Pickup Date',
      returnDateLabel: 'Return Date',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your full name',
      phoneLabel: 'Mobile Number',
      phonePlaceholder: '05X XXX XXXX',
      notesLabel: 'Additional Notes (Optional)',
      notesPlaceholder: 'e.g. Preferred pickup time or child seat request',
      summaryTotalLabel: 'Estimated Total',
      summaryDaysLabel: (days) => (days === 1 ? '1 day rental' : `${days} days rental`),
      submitCta: 'Prepare Request Summary',
      cancelCta: 'Back to Details',
      validationError: 'Please enter your full name and mobile number.',
      dateError: 'Please choose a return date after the pickup date.',
      successTitle: 'Booking Summary Ready',
      successDesc:
        'Reach out directly to our Riyadh team to finalize pickup with the reference below.',
      successRefLabel: 'Reference Number',
      backToCarCta: 'Back to Vehicle Details',
      backToFleetCta: 'Browse Full Fleet',
    },
    compare: {
      barTitle: (count) => `${count} ${count === 1 ? 'vehicle' : 'vehicles'} selected to compare`,
      openBtn: 'Compare Now',
      clearBtn: 'Clear',
      modalTitle: 'Side-by-Side Vehicle Comparison',
      modalSubtitle: 'Compare pricing and technical specs to pick the ideal match for your trip.',
      backLabel: 'Back to Fleet',
      removeAria: 'Remove from comparison',
      needMoreHint: 'Select at least one more vehicle to compare side by side.',
      rows: {
        category: 'Category',
        year: 'Model Year',
        daily: 'Daily Rate',
        weekly: 'Weekly Rate',
        monthly: 'Monthly Rate',
        seats: 'Seats',
        bags: 'Luggage',
        transmission: 'Transmission',
        fuel: 'Fuel',
        engine: 'Engine',
        drive: 'Drivetrain',
        availability: 'Status',
      },
    },
    footer: {
      about:
        'Al-Montalaq First Car Rental · Riyadh — delivering a reliable, refined driving experience backed by attentive service.',
      copyright: '© 2027 Al-Montalaq First Car Rental. All rights reserved.',
    },
    cars: [
      {
        id: 'economy-hatch-white',
        category: 'economy',
        categoryLabel: 'Economy',
        brand: 'Volkswagen',
        name: 'Modern Compact Hatchback',
        trim: 'Smart Trim · Fuel Efficient',
        color: 'Pearl White',
        year: 2025,
        available: true,
        featuredRank: 1,
        dailyPrice: 145,
        weeklyPrice: 890,
        monthlyPrice: 3250,
        seats: 5,
        bags: 2,
        doors: 5,
        transmission: 'Automatic',
        fuel: 'Petrol',
        engine: '1.5L 4-Cyl',
        drive: 'FWD',
        description:
          'Nimble, stylish, and easy to park for everyday city commutes, delivering excellent fuel economy and modern safety assists.',
        image: hatchWhiteImg,
        imageAlt: 'Pearl white modern compact hatchback in a clean light-gray studio',
        gallery: [
          { src: hatchWhiteImg, alt: 'Front three-quarter view of pearl white hatchback' },
          { src: gallerySedanRearImg, alt: 'Rear styling and LED light signature' },
          { src: gallerySedanInteriorImg, alt: 'Front cockpit and digital display' },
          { src: galleryDetailWheelImg, alt: 'Machined alloy wheel and LED headlamp detail' },
        ],
        features: [
          'Touchscreen with Apple CarPlay & Android Auto',
          'Rear camera & parking sensors',
          'Automatic climate control',
          'Cruise control & hill-start assist',
          'Keyless entry & push-button start',
        ],
        requirements: [
          'Valid driving license',
          'National ID or valid residency card',
          'Refundable security deposit per Al-Montalaq First policy',
        ],
        branches: [
          { id: 'al-rehab', name: 'Riyadh Main Location', available: true },
          { id: 'palestine-st', name: 'Riyadh Main Location', available: true },
        ],
      },
      {
        id: 'economy-sedan-gray',
        category: 'economy',
        categoryLabel: 'Economy',
        brand: 'Honda',
        name: 'Compact City Sedan',
        trim: 'Comfort Trim · Balanced Daily',
        color: 'Titanium Gray',
        year: 2025,
        available: true,
        featuredRank: 3,
        dailyPrice: 165,
        weeklyPrice: 1020,
        monthlyPrice: 3690,
        seats: 5,
        bags: 3,
        doors: 4,
        transmission: 'Automatic',
        fuel: 'Petrol',
        engine: '1.6L 4-Cyl',
        drive: 'FWD',
        description:
          'Dependable everyday sedan offering smooth suspension, generous trunk space, and efficient operating costs for city and short highway trips.',
        image: economyGrayImg,
        imageAlt: 'Titanium gray compact city sedan inside a bright studio',
        gallery: [
          { src: economyGrayImg, alt: 'Front three-quarter view of gray compact sedan' },
          { src: gallerySedanRearImg, alt: 'Sedan rear three-quarter studio view' },
          { src: gallerySedanInteriorImg, alt: 'Comfortable driver cockpit and cluster' },
          { src: galleryDetailWheelImg, alt: 'Alloy wheel and headlamp detail' },
        ],
        features: [
          'Rear A/C vents for passenger comfort',
          'Clear rearview backup camera',
          'Bluetooth & dual USB-C fast charging',
          'Multiple airbags & electronic stability control',
        ],
        requirements: [
          'Valid driving license',
          'National ID or valid residency card',
          'Standard daily mileage allowance applies',
        ],
        branches: [
          { id: 'al-rehab', name: 'Riyadh Main Location', available: true },
          { id: 'palestine-st', name: 'Riyadh Main Location', available: false },
        ],
      },
      {
        id: 'sedan-midsize-silver',
        category: 'sedan',
        categoryLabel: 'Sedan',
        brand: 'Volvo',
        name: 'Executive Midsize Sedan',
        trim: 'Executive Trim · Hybrid Quiet',
        color: 'Metallic Silver',
        year: 2026,
        available: true,
        featuredRank: 2,
        dailyPrice: 245,
        weeklyPrice: 1520,
        monthlyPrice: 5450,
        seats: 5,
        bags: 3,
        doors: 4,
        transmission: 'Automatic',
        fuel: 'Hybrid',
        engine: '2.0L Hybrid',
        drive: 'FWD',
        description:
          'Refined hybrid executive sedan combining hushed highway poise with low fuel consumption and a well-appointed cabin.',
        image: midsizeSilverImg,
        imageAlt: 'Metallic silver executive midsize sedan in a light architectural studio',
        gallery: [
          { src: midsizeSilverImg, alt: 'Front three-quarter view of metallic silver sedan' },
          { src: gallerySedanRearImg, alt: 'Rear LED light bar profile' },
          { src: gallerySedanInteriorImg, alt: 'Digital instrument cockpit and leather trim' },
          { src: galleryDetailWheelImg, alt: 'Sport alloy wheel and LED headlamp detail' },
        ],
        features: [
          'Power leather seats with front ventilation',
          'Forward radar & lane departure warning',
          'High-resolution infotainment & premium audio',
          'Adaptive LED headlights',
          'Wireless smartphone charger',
        ],
        requirements: [
          'Valid driving license',
          'National ID or valid residency card',
          'Minimum driver age per midsize class policy',
        ],
        branches: [
          { id: 'al-rehab', name: 'Riyadh Main Location', available: true },
          { id: 'palestine-st', name: 'Riyadh Main Location', available: true },
        ],
      },
      {
        id: 'sedan-business-blue',
        category: 'sedan',
        categoryLabel: 'Sedan',
        brand: 'Toyota',
        name: 'Midnight Business Sedan',
        trim: 'Business Class · Poised Ride',
        color: 'Midnight Blue',
        year: 2025,
        available: true,
        featuredRank: 5,
        dailyPrice: 230,
        weeklyPrice: 1410,
        monthlyPrice: 5100,
        seats: 5,
        bags: 3,
        doors: 4,
        transmission: 'Automatic',
        fuel: 'Petrol',
        engine: '2.5L 4-Cyl',
        drive: 'FWD',
        description:
          'Finished in deep midnight blue reflecting refined executive style, with enhanced cabin insulation and generous rear legroom.',
        image: businessBlueImg,
        imageAlt: 'Deep midnight-blue business sedan inside a white studio',
        gallery: [
          { src: businessBlueImg, alt: 'Front view of midnight-blue business sedan' },
          { src: gallerySedanRearImg, alt: 'Executive rear profile and LED bar' },
          { src: gallerySedanInteriorImg, alt: 'Spacious cockpit and digital gauges' },
          { src: galleryDetailWheelImg, alt: 'Wheel and lighting detail' },
        ],
        features: [
          'Enhanced cabin acoustic insulation',
          'Blind-spot monitoring system',
          'Dual-zone automatic climate control',
          'Adaptive cruise control',
        ],
        requirements: [
          'Valid driving license',
          'National ID or valid residency card',
          'Bank card or refundable deposit per policy',
        ],
        branches: [
          { id: 'al-rehab', name: 'Riyadh Main Location', available: false },
          { id: 'palestine-st', name: 'Riyadh Main Location', available: true },
        ],
      },
      {
        id: 'suv-crossover-navy',
        category: 'suv',
        categoryLabel: 'SUV',
        brand: 'Hyundai',
        name: 'Sporty Compact Crossover',
        trim: 'Dynamic AWD · City & Highway',
        color: 'Deep Navy Metallic',
        year: 2026,
        available: true,
        featuredRank: 4,
        dailyPrice: 285,
        weeklyPrice: 1750,
        monthlyPrice: 6350,
        seats: 5,
        bags: 4,
        doors: 5,
        transmission: 'Automatic',
        fuel: 'Petrol',
        engine: '2.0L Turbo',
        drive: 'AWD',
        description:
          'Commanding seating height with intelligent all-wheel drive, versatile cargo volume, and crisp athletic proportions.',
        image: crossoverNavyImg,
        imageAlt: 'Deep navy metallic compact crossover SUV on a cool gray studio floor',
        gallery: [
          { src: crossoverNavyImg, alt: 'Front three-quarter view of deep navy crossover' },
          { src: gallerySuvRearImg, alt: 'Rear three-quarter SUV studio view' },
          { src: gallerySuvInteriorImg, alt: 'Spacious leather cabin and panoramic roof' },
          { src: galleryDetailWheelImg, alt: 'Alloy wheel and LED matrix detail' },
        ],
        features: [
          'Intelligent AWD with multi-drive modes',
          '360-degree surround-view camera',
          'Panoramic glass sunroof',
          'Power liftgate & wide cargo bay',
          'Lane-keeping & blind-spot assist',
        ],
        requirements: [
          'Valid driving license',
          'National ID or valid residency card',
          'Compliance with standard highway safety terms',
        ],
        branches: [
          { id: 'al-rehab', name: 'Riyadh Main Location', available: true },
          { id: 'palestine-st', name: 'Riyadh Main Location', available: true },
        ],
      },
      {
        id: 'suv-fullsize-pearl',
        category: 'suv',
        categoryLabel: 'SUV',
        brand: 'Lexus',
        name: 'Flagship Full-Size SUV',
        trim: 'Platinum Trim · 7-Seat',
        color: 'Pearl White',
        year: 2026,
        available: true,
        featuredRank: 6,
        dailyPrice: 495,
        weeklyPrice: 3050,
        monthlyPrice: 10900,
        seats: 7,
        bags: 5,
        doors: 5,
        transmission: 'Automatic',
        fuel: 'Petrol',
        engine: '3.5L Twin-Turbo V6',
        drive: '4WD',
        description:
          'Maximum space and authority for large families and long-distance touring, backed by effortless twin-turbo power and refined safety tech.',
        image: fullsizeSuvPearlImg,
        imageAlt: 'Pearl white full-size luxury 7-seat SUV in a light studio',
        gallery: [
          { src: fullsizeSuvPearlImg, alt: 'Front three-quarter view of pearl white full-size SUV' },
          { src: gallerySuvRearImg, alt: 'Full-size SUV rear three-quarter profile' },
          { src: gallerySuvInteriorImg, alt: 'Leather three-row cabin with glass roof' },
          { src: galleryDetailWheelImg, alt: 'Large polished alloy wheel detail' },
        ],
        features: [
          'Full 3-row seating for 7 adults',
          'Tri-zone climate control with rear panel',
          'Built-in center console cooler box',
          'Adaptive suspension for composed ride quality',
          'Rear entertainment screens & premium audio',
        ],
        requirements: [
          'Valid driving license',
          'National ID or valid residency card',
          'Coverage tier aligned with flagship SUV class',
        ],
        branches: [
          { id: 'al-rehab', name: 'Riyadh Main Location', available: true },
          { id: 'palestine-st', name: 'Riyadh Main Location', available: true },
        ],
      },
      {
        id: 'family-van-black',
        category: 'family',
        categoryLabel: 'Family',
        brand: 'Kia',
        name: 'Luxury Family MPV Van',
        trim: 'Lounge Trim · 7-Seat Spacious',
        color: 'Obsidian Black',
        year: 2025,
        available: true,
        featuredRank: 7,
        dailyPrice: 360,
        weeklyPrice: 2240,
        monthlyPrice: 7950,
        seats: 7,
        bags: 6,
        doors: 5,
        transmission: 'Automatic',
        fuel: 'Petrol',
        engine: '3.5L V6',
        drive: 'FWD',
        description:
          'Purpose-built for comfortable family and group travel with power sliding doors, captain seats, and exceptional luggage room.',
        image: familyVanBlackImg,
        imageAlt: 'Obsidian black luxury family MPV van in a bright modern studio',
        gallery: [
          { src: familyVanBlackImg, alt: 'Front view of black family MPV van' },
          { src: gallerySuvInteriorImg, alt: 'Spacious interior cabin and lounge seating' },
          { src: gallerySuvRearImg, alt: 'Wide rear tailgate and cargo view' },
          { src: galleryDetailWheelImg, alt: 'Alloy wheel and modern headlamp detail' },
        ],
        features: [
          'Dual power sliding side doors',
          'Room for up to 6 large travel suitcases',
          'Reclining middle-row captain chairs',
          'Integrated sunshades & USB ports in all rows',
        ],
        requirements: [
          'Valid driving license',
          'National ID or valid residency card',
          'Standard refundable deposit upon handover',
        ],
        branches: [
          { id: 'al-rehab', name: 'Riyadh Main Location', available: true },
          { id: 'palestine-st', name: 'Riyadh Main Location', available: false },
        ],
      },
      {
        id: 'luxury-executive-silver',
        category: 'luxury',
        categoryLabel: 'Luxury',
        brand: 'Genesis',
        name: 'VIP Executive Sedan',
        trim: 'VIP Class · Hospitality Edition',
        color: 'Champagne Silver',
        year: 2026,
        available: false,
        featuredRank: 9,
        dailyPrice: 640,
        weeklyPrice: 3950,
        monthlyPrice: 13800,
        seats: 5,
        bags: 3,
        doors: 4,
        transmission: 'Automatic',
        fuel: 'Petrol',
        engine: '3.0L Turbo',
        drive: 'RWD',
        description:
          'Understated elegance and whispered cabin comfort crafted for board meetings, special events, and VIP guest hospitality.',
        image: executiveSilverImg,
        imageAlt: 'Champagne silver VIP executive sedan inside a refined showroom',
        gallery: [
          { src: executiveSilverImg, alt: 'Front view of champagne silver VIP sedan' },
          { src: gallerySedanInteriorImg, alt: 'Luxury cabin and integrated display' },
          { src: gallerySedanRearImg, alt: 'Clean rear silhouette with LED light bar' },
          { src: galleryDetailWheelImg, alt: 'Luxury alloy wheel detail' },
        ],
        features: [
          'Nappa leather seats with massage & heating',
          'Customizable ambient interior lighting',
          'High-fidelity surround sound system',
          'Soft-close doors & acoustic laminated glass',
        ],
        requirements: [
          'Valid driving license',
          'National ID or valid residency card',
          'Credit card required for luxury class deposit',
        ],
        branches: [
          { id: 'al-rehab', name: 'Riyadh Main Location', available: false },
          { id: 'palestine-st', name: 'Riyadh Main Location', available: false },
        ],
      },
      {
        id: 'luxury-flagship-obsidian',
        category: 'luxury',
        categoryLabel: 'Luxury',
        brand: 'Mercedes-Benz',
        name: 'Obsidian Flagship Sedan',
        trim: 'Prestige Trim · First-Class Rear',
        color: 'Obsidian Black',
        year: 2026,
        available: true,
        featuredRank: 8,
        dailyPrice: 890,
        weeklyPrice: 5400,
        monthlyPrice: 18900,
        seats: 5,
        bags: 4,
        doors: 4,
        transmission: 'Automatic',
        fuel: 'Petrol',
        engine: '3.0L Turbo Hybrid',
        drive: 'AWD',
        description:
          'The pinnacle of Al-Montalaq First luxury, blending air-suspension serenity with executive rear lounge seating and commanding road presence.',
        image: luxuryObsidianImg,
        imageAlt: 'Obsidian black flagship luxury sedan in a minimalist showroom',
        gallery: [
          { src: luxuryObsidianImg, alt: 'Front three-quarter view of obsidian flagship sedan' },
          { src: gallerySedanInteriorImg, alt: 'Digital flagship cockpit and refined finishes' },
          { src: gallerySedanRearImg, alt: 'Distinguished rear LED light profile' },
          { src: galleryDetailWheelImg, alt: 'Multi-spoke alloy wheel and LED lighting' },
        ],
        features: [
          'Reclining executive rear seats with footrest',
          'Adaptive air suspension for effortless glide',
          'Advanced driver assistance & night vision',
          'Panoramic roof with electronic dimming',
          'White-glove detailing prior to every handover',
        ],
        requirements: [
          'Valid driving license',
          'National ID or valid residency card',
          'Credit card & prestige class insurance tier',
        ],
        branches: [
          { id: 'al-rehab', name: 'Riyadh Main Location', available: true },
          { id: 'palestine-st', name: 'Riyadh Main Location', available: true },
        ],
      },
    ],
  },
};

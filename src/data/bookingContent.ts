export type BookingLang = 'ar' | 'en';

export interface BookingAddon {
  id: 'full-insurance' | 'unlimited-km' | 'child-seat' | 'extra-driver' | 'delivery';
  title: string;
  desc: string;
  price: number;
  billing: 'per-day' | 'flat';
}

export interface BookingDictionary {
  dir: 'rtl' | 'ltr';
  currencyLabel: string;
  locationLabel: string;
  locationValue: string;
  locationNote: string;
  header: {
    eyebrow: string;
    title: string;
    subtitle: string;
    browseCars: string;
    previewBadge: string;
  };
  steps: {
    vehicle: string;
    details: string;
    payment: string;
    confirm: string;
  };
  step1: {
    pickupLocationLabel: string;
    pickupDateLabel: string;
    returnDateLabel: string;
    pickupTimeLabel: string;
    quickDurationLabel: string;
    categoryLabel: string;
    chooseCarTitle: string;
    chooseCarHint: string;
    filtersCta: string;
    unavailableText: string;
    selectedText: string;
    deselectHint: string;
    selectText: string;
    lockedHint: string;
    perDay: string;
    dateError: string;
    carError: string;
    noCarsTitle: string;
    noCarsDesc: string;
    resetFiltersCta: string;
    nextCta: string;
  };
  step2: {
    addonsTitle: string;
    addonsSubtitle: string;
    perDayLabel: string;
    flatLabel: string;
    customerTitle: string;
    customerSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    idLabel: string;
    idPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    optionalTag: string;
    licenseConfirmLabel: string;
    validationError: string;
    nameError: string;
    phoneError: string;
    emailError: string;
    idError: string;
    licenseError: string;
    backCta: string;
    submitCta: string;
  };
  payment: {
    title: string;
    subtitle: string;
    amountDueLabel: string;
    payCta: string;
    processingLabel: string;
    safeNote: string;
    backCta: string;
    methodName: string;
  };
  summary: {
    title: string;
    emptyTitle: string;
    emptyHint: string;
    daysLabel: (days: number) => string;
    baseRental: string;
    tierBreakdown: (months: number, weeks: number, days: number) => string;
    discountLabel: (percent: number) => string;
    addonsLabel: string;
    subtotalLabel: string;
    vatLabel: string;
    totalLabel: string;
    previewNote: string;
  };
  receipt: {
    title: string;
    subtitle: string;
    refLabel: string;
    vehicleLabel: string;
    offerLabel: string;
    locationLabel: string;
    scheduleLabel: string;
    customerLabel: string;
    addonsLabel: string;
    paymentMethodLabel: string;
    noAddons: string;
    copyCta: string;
    copiedNotice: string;
    newBookingCta: string;
    browseFleetCta: string;
    homeCta: string;
  };
  addons: BookingAddon[];
  times: string[];
}

export const BOOKING_CONTENT: Record<BookingLang, BookingDictionary> = {
  ar: {
    dir: 'rtl',
    currencyLabel: 'ر.س',
    locationLabel: 'موقع الاستلام والتسليم',
    locationValue: 'مقر المنطلق الأول — الرياض',
    locationNote: 'استلام مباشر وسريع من مقرنا الرئيسي في الرياض، مع خدمة التوصيل داخل المدينة عند الطلب.',
    header: {
      eyebrow: 'الحجز الإلكتروني · الرياض',
      title: 'أكمل حجزك بخطوات واضحة',
      subtitle: 'اختر سيارتك المناسبة، حدّد مدة الرحلة، وأنهِ تجهيز حجزك بكل سلاسة وشفافية.',
      browseCars: 'استعراض الأسطول',
      previewBadge: 'تسعير شامل وشفاف — لا يتم خصم أي مبلغ فعلي',
    },
    steps: {
      vehicle: 'السيارة والمدة',
      details: 'الإضافات والبيانات',
      payment: 'الدفع',
      confirm: 'التأكيد',
    },
    step1: {
      pickupLocationLabel: 'الاستلام والتسليم',
      pickupDateLabel: 'تاريخ الاستلام',
      returnDateLabel: 'تاريخ الإرجاع',
      pickupTimeLabel: 'وقت الاستلام',
      quickDurationLabel: 'مدد سريعة',
      categoryLabel: 'الفئة',
      chooseCarTitle: 'اختر السيارة المناسبة',
      chooseCarHint: 'تُحتسب أفضل تسعيرة تلقائياً عند الحجز الأسبوعي أو الشهري.',
      filtersCta: 'الفلاتر',
      unavailableText: 'محجوزة حالياً',
      selectedText: 'مختارة',
      deselectHint: 'اضغط لإلغاء الاختيار',
      selectText: 'اختيار السيارة',
      lockedHint: 'ألغِ اختيار السيارة الحالية للتبديل',
      perDay: 'يومياً',
      dateError: 'يرجى اختيار تاريخ إرجاع بعد تاريخ الاستلام.',
      carError: 'يرجى اختيار سيارة متاحة للمتابعة.',
      noCarsTitle: 'لا توجد سيارات مطابقة للفلاتر الحالية',
      noCarsDesc: 'جرّب تعديل خيارات التصفية أو عرض كامل أسطول المنطلق الأول.',
      resetFiltersCta: 'إظهار جميع السيارات',
      nextCta: 'متابعة للإضافات والبيانات',
    },
    step2: {
      addonsTitle: 'إضافات اختيارية لراحتك',
      addonsSubtitle: 'خصّص رحلتك بالخدمات التي تحتاجها قبل إتمام البيانات.',
      perDayLabel: 'يومياً',
      flatLabel: 'مرة واحدة',
      customerTitle: 'بيانات المستأجر',
      customerSubtitle: 'جميع الحقول الأساسية مطلوبة لتجهيز عقد الإيجار بدقة.',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'أدخل الاسم كما في الهوية',
      phoneLabel: 'رقم الجوال',
      phonePlaceholder: '05X XXX XXXX',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'example@domain.com',
      idLabel: 'رقم الهوية / الإقامة',
      idPlaceholder: '10XXXXXXXX',
      notesLabel: 'ملاحظات إضافية',
      notesPlaceholder: 'مثل: طلب تجهيز معيّن أو وقت استلام مرن',
      optionalTag: '(اختياري)',
      licenseConfirmLabel: 'أقر بامتلاك رخصة قيادة سارية المفعول وقت استلام السيارة.',
      validationError: 'يرجى استكمال جميع الحقول المطلوبة بشكل صحيح للمتابعة.',
      nameError: 'يرجى إدخال الاسم الكامل (3 أحرف على الأقل).',
      phoneError: 'يرجى إدخال رقم جوال صحيح.',
      emailError: 'يرجى إدخال بريد إلكتروني صحيح.',
      idError: 'يرجى إدخال رقم هوية أو إقامة مكوّن من 10 أرقام.',
      licenseError: 'يرجى تأكيد امتلاك رخصة قيادة سارية للمتابعة.',
      backCta: 'رجوع لاختيار السيارة',
      submitCta: 'المتابعة إلى الدفع',
    },
    payment: {
      title: 'إتمام الدفع عبر مصرف الراجحي',
      subtitle: 'راجع المبلغ المستحق ثم أكمل التأكيد عبر بوابة الدفع الآمنة (لا يتم خصم أي مبلغ فعلي).',
      amountDueLabel: 'المبلغ المستحق للدفع',
      payCta: 'تأكيد الدفع عبر الراجحي',
      processingLabel: 'جارٍ تأكيد الدفع عبر الراجحي...',
      safeNote: 'تأكيد فوري وآمن — لا يتم خصم أي مبلغ مالي من حسابك في هذه النسخة',
      backCta: 'العودة لتعديل البيانات',
      methodName: 'مصرف الراجحي',
    },
    summary: {
      title: 'ملخص الحجز',
      emptyTitle: 'لم يتم اختيار سيارة بعد',
      emptyHint: 'اختر سيارة متاحة من القائمة لتظهر تفاصيل التكلفة التقديرية فوراً.',
      daysLabel: (days) =>
        days === 1 ? 'يوم واحد' : days === 2 ? 'يومان' : days <= 10 ? `${days} أيام` : `${days} يوماً`,
      baseRental: 'قيمة الإيجار الأساسي',
      tierBreakdown: (months, weeks, days) => {
        const parts: string[] = [];
        if (months > 0) parts.push(months === 1 ? 'شهر' : `${months} أشهر`);
        if (weeks > 0) parts.push(weeks === 1 ? 'أسبوع' : `${weeks} أسابيع`);
        if (days > 0) parts.push(days === 1 ? 'يوم' : days === 2 ? 'يومان' : `${days} أيام`);
        return parts.join(' + ');
      },
      discountLabel: (percent) => `خصم العرض (-${percent}%)`,
      addonsLabel: 'الإضافات الاختيارية',
      subtotalLabel: 'المجموع قبل الضريبة',
      vatLabel: 'ضريبة القيمة المضافة (15%)',
      totalLabel: 'الإجمالي النهائي',
      previewNote: 'الأسعار والضريبة تقديرية وتُعتمد القيمة النهائية عند توقيع العقد في مقر الرياض.',
    },
    receipt: {
      title: 'تم تأكيد طلب الحجز بنجاح',
      subtitle: 'احتفظ بالرقم المرجعي أدناه — فريق المنطلق الأول في الرياض جاهز لاستقبالك.',
      refLabel: 'الرقم المرجعي',
      vehicleLabel: 'السيارة',
      offerLabel: 'العرض المطبّق',
      locationLabel: 'موقع الاستلام',
      scheduleLabel: 'الفترة ووقت الاستلام',
      customerLabel: 'المستأجر',
      addonsLabel: 'الإضافات المختارة',
      paymentMethodLabel: 'وسيلة الدفع',
      noAddons: 'بدون إضافات',
      copyCta: 'نسخ ملخص الحجز',
      copiedNotice: 'تم نسخ ملخص الحجز بنجاح',
      newBookingCta: 'حجز سيارة أخرى',
      browseFleetCta: 'استعراض الأسطول',
      homeCta: 'العودة للرئيسية',
    },
    addons: [
      {
        id: 'full-insurance',
        title: 'تغطية تأمينية شاملة',
        desc: 'تقليل نسبة التحمل وراحة بال إضافية طوال الرحلة',
        price: 45,
        billing: 'per-day',
      },
      {
        id: 'unlimited-km',
        title: 'كيلومترات مفتوحة',
        desc: 'مثالية للسفر بين المدن والمشاوير الطويلة',
        price: 35,
        billing: 'per-day',
      },
      {
        id: 'child-seat',
        title: 'مقعد أطفال معتمد',
        desc: 'مجهّز ونظيف لسلامة الأطفال في المقاعد الخلفية',
        price: 25,
        billing: 'per-day',
      },
      {
        id: 'extra-driver',
        title: 'إضافة سائق ثانٍ',
        desc: 'تغطية رسمية لسائق إضافي على نفس العقد',
        price: 30,
        billing: 'per-day',
      },
      {
        id: 'delivery',
        title: 'توصيل السيارة لموقعك',
        desc: 'تسليم مباشر داخل نطاق مدينة الرياض بالتنسيق المسبق',
        price: 120,
        billing: 'flat',
      },
    ],
    times: ['09:00', '10:30', '12:00', '14:00', '16:00', '18:00', '20:00', '21:30'],
  },
  en: {
    dir: 'ltr',
    currencyLabel: 'SAR',
    locationLabel: 'Pickup & Return Location',
    locationValue: 'Al-Montalaq First HQ — Riyadh',
    locationNote: 'Direct pickup from our Riyadh headquarters, with optional city-wide delivery on request.',
    header: {
      eyebrow: 'Online Booking · Riyadh',
      title: 'Complete Your Booking in Clear Steps',
      subtitle: 'Pick your vehicle, set your travel dates, and finalize your reservation smoothly and transparently.',
      browseCars: 'Browse Fleet',
      previewBadge: 'Transparent pricing — no live charge is processed',
    },
    steps: {
      vehicle: 'Vehicle & Dates',
      details: 'Extras & Details',
      payment: 'Payment',
      confirm: 'Confirmed',
    },
    step1: {
      pickupLocationLabel: 'Pickup & Return',
      pickupDateLabel: 'Pickup Date',
      returnDateLabel: 'Return Date',
      pickupTimeLabel: 'Pickup Time',
      quickDurationLabel: 'Quick Duration',
      categoryLabel: 'Class',
      chooseCarTitle: 'Choose Your Vehicle',
      chooseCarHint: 'Smart weekly and monthly rates are applied automatically.',
      filtersCta: 'Filters',
      unavailableText: 'Currently booked',
      selectedText: 'Selected',
      deselectHint: 'Tap to deselect',
      selectText: 'Select Vehicle',
      lockedHint: 'Deselect current vehicle to switch',
      perDay: '/ day',
      dateError: 'Please choose a return date after the pickup date.',
      carError: 'Please select an available vehicle to continue.',
      noCarsTitle: 'No vehicles match your active filters',
      noCarsDesc: 'Adjust your filters or view the complete Al-Montalaq First fleet.',
      resetFiltersCta: 'Show All Vehicles',
      nextCta: 'Continue to Extras & Details',
    },
    step2: {
      addonsTitle: 'Optional Extras',
      addonsSubtitle: 'Customize your drive with the services you need before finishing your details.',
      perDayLabel: '/ day',
      flatLabel: 'one-time',
      customerTitle: 'Driver Details',
      customerSubtitle: 'All core fields are required to prepare your rental agreement accurately.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter full name as on ID',
      phoneLabel: 'Mobile Number',
      phonePlaceholder: '05X XXX XXXX',
      emailLabel: 'Email Address',
      emailPlaceholder: 'example@domain.com',
      idLabel: 'National ID / Iqama',
      idPlaceholder: '10XXXXXXXX',
      notesLabel: 'Additional Notes',
      notesPlaceholder: 'e.g. Specific prep request or arrival note',
      optionalTag: '(Optional)',
      licenseConfirmLabel: 'I confirm holding a valid driving license at pickup.',
      validationError: 'Please complete all required fields accurately to continue.',
      nameError: 'Please enter your full name (at least 3 characters).',
      phoneError: 'Please enter a valid mobile number.',
      emailError: 'Please enter a valid email address.',
      idError: 'Please enter a valid 10-digit National ID / Iqama.',
      licenseError: 'Please confirm holding a valid driving license to continue.',
      backCta: 'Back to Vehicles',
      submitCta: 'Continue to Payment',
    },
    payment: {
      title: 'Complete Payment via alrajhi bank',
      subtitle: 'Review your final total and confirm through the secure checkout flow (no live charge).',
      amountDueLabel: 'Total Amount Due',
      payCta: 'Confirm Payment with alrajhi',
      processingLabel: 'Confirming via alrajhi bank...',
      safeNote: 'Instant & safe confirmation — no real charge is made in this version',
      backCta: 'Back to Edit Details',
      methodName: 'alrajhi bank',
    },
    summary: {
      title: 'Booking Summary',
      emptyTitle: 'No vehicle selected yet',
      emptyHint: 'Choose an available vehicle from the list to preview the live cost breakdown.',
      daysLabel: (days) => (days === 1 ? '1 day' : `${days} days`),
      baseRental: 'Base rental',
      tierBreakdown: (months, weeks, days) => {
        const parts: string[] = [];
        if (months > 0) parts.push(`${months} mo`);
        if (weeks > 0) parts.push(`${weeks} wk`);
        if (days > 0) parts.push(`${days} d`);
        return parts.join(' + ');
      },
      discountLabel: (percent) => `Offer Discount (-${percent}%)`,
      addonsLabel: 'Selected extras',
      subtotalLabel: 'Subtotal before VAT',
      vatLabel: 'Estimated VAT (15%)',
      totalLabel: 'Final Total',
      previewNote: 'Rates and VAT are estimates; final contract total is confirmed at pickup in Riyadh.',
    },
    receipt: {
      title: 'Booking Request Confirmed',
      subtitle: 'Save your reference number below — our Riyadh team is ready to welcome you.',
      refLabel: 'Reference',
      vehicleLabel: 'Vehicle',
      offerLabel: 'Applied Offer',
      locationLabel: 'Pickup Location',
      scheduleLabel: 'Dates & Pickup Time',
      customerLabel: 'Driver',
      addonsLabel: 'Selected Extras',
      paymentMethodLabel: 'Payment Method',
      noAddons: 'None',
      copyCta: 'Copy Summary',
      copiedNotice: 'Booking summary copied',
      newBookingCta: 'Book Another Car',
      browseFleetCta: 'Browse Fleet',
      homeCta: 'Back to Home',
    },
    addons: [
      {
        id: 'full-insurance',
        title: 'Comprehensive Coverage',
        desc: 'Reduced deductible for extra peace of mind',
        price: 45,
        billing: 'per-day',
      },
      {
        id: 'unlimited-km',
        title: 'Unlimited Mileage',
        desc: 'Ideal for intercity travel and long trips',
        price: 35,
        billing: 'per-day',
      },
      {
        id: 'child-seat',
        title: 'Certified Child Seat',
        desc: 'Sanitized and fitted for rear-seat safety',
        price: 25,
        billing: 'per-day',
      },
      {
        id: 'extra-driver',
        title: 'Additional Driver',
        desc: 'Authorized second driver on the same contract',
        price: 30,
        billing: 'per-day',
      },
      {
        id: 'delivery',
        title: 'Vehicle Delivery',
        desc: 'Direct drop-off within Riyadh with advance coordination',
        price: 120,
        billing: 'flat',
      },
    ],
    times: ['09:00', '10:30', '12:00', '14:00', '16:00', '18:00', '20:00', '21:30'],
  },
};

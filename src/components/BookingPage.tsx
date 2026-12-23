import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  CarFront,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Fuel,
  Gauge,
  Loader2,
  Lock,
  MapPin,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Tag,
  Users,
  X,
} from 'lucide-react';
import { CARS_CONTENT, type CarCategory, type CarItem } from '../data/carsContent';
import { BOOKING_CONTENT, type BookingLang } from '../data/bookingContent';
import {
  countActiveFleetFilters,
  DEFAULT_FLEET_FILTERS,
  filterAndSortCars,
  FleetFiltersModal,
  type FleetFilterState,
} from './FleetFiltersModal';

export interface AppliedOfferPayload {
  id: string;
  title: string;
  carName: string;
  badge: string;
  discountPercent: number;
  discountedPrice: string;
  originalPrice?: string;
  priceUnit: string;
  image: string;
  category: 'daily' | 'weekly' | 'monthly' | 'special';
}

export interface BookingPresetPayload {
  branch?: 'al-rehab' | 'palestine-st';
  pickupDate?: string;
  returnDate?: string;
  category?: CarCategory;
  offer?: AppliedOfferPayload | null;
}

export interface BookingPageProps {
  lang: BookingLang;
  preset?: BookingPresetPayload | null;
  onActionNotice: (message: string) => void;
  onNavigateCars: () => void;
  onNavigateHome: () => void;
}

const COPPER_CTA_STYLE = {
  background: 'linear-gradient(135deg, #F3A86E 0%, #E38A4B 52%, #C86A2B 100%)',
};

/** Clean geometric emblem & wordmark styled after Al Rajhi Bank identity */
function AlRajhiLogo({ light = false }: { light?: boolean }) {
  const primary = light ? '#FFFFFF' : '#002D72';
  const accent = light ? '#93B8FF' : '#2563EB';
  return (
    <span className="inline-flex items-center gap-2.5 select-none" dir="ltr">
      <svg
        viewBox="0 0 40 40"
        className="h-9 w-9 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="10"
          fill={light ? 'rgba(255,255,255,0.16)' : '#EEF3FC'}
          stroke={light ? 'rgba(255,255,255,0.38)' : '#C7D6F2'}
          strokeWidth="1.5"
        />
        <path
          d="M11 26.5C13.5 21 17.5 14 23 11.5C25.6 10.3 28.4 10.4 30 11.8C26.5 12.2 22.8 14.8 19.6 20.2C18.2 22.6 17.1 24.8 16.3 26.5H11Z"
          fill={primary}
        />
        <path
          d="M17.5 26.5C19.6 22.8 22.6 17.8 27 15.8C28.1 15.3 29.2 15.2 30.2 15.4C27.2 17 24.5 20.2 22.4 24.2L21.2 26.5H17.5Z"
          fill={accent}
        />
      </svg>
      <span className="flex flex-col leading-tight text-left">
        <span
          className="text-[15px] font-extrabold tracking-tight"
          style={{ color: primary }}
        >
          alrajhi bank
        </span>
        <span
          className="text-[12px] font-bold"
          style={{ color: light ? 'rgba(255,255,255,0.88)' : '#33538E' }}
        >
          مصرف الراجحي
        </span>
      </span>
    </span>
  );
}

function formatLocalIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getTodayIso(): string {
  return formatLocalIsoDate(new Date());
}

function addDaysIso(baseDate: string, days: number): string {
  const d = new Date(`${baseDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return baseDate;
  d.setDate(d.getDate() + days);
  return formatLocalIsoDate(d);
}

function diffDays(startIso: string, endIso: string): number {
  const start = new Date(`${startIso}T00:00:00`);
  const end = new Date(`${endIso}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  return Math.round((end.getTime() - start.getTime()) / 86_400_000);
}

function formatPrice(val: number): string {
  return val.toLocaleString('en-US');
}

function calcTieredBase(car: CarItem, totalDays: number) {
  const safeDays = Math.max(1, totalDays);
  const months = Math.floor(safeDays / 30);
  const rem = safeDays % 30;
  const weeks = Math.floor(rem / 7);
  const days = rem % 7;
  const total = months * car.monthlyPrice + weeks * car.weeklyPrice + days * car.dailyPrice;
  return { months, weeks, days, total };
}

function mapOfferToCarId(offer: AppliedOfferPayload): string {
  if (offer.id === 'featured-flagship-suv') return 'suv-fullsize-pearl';
  if (offer.id === 'daily-city-sedan') return 'economy-sedan-gray';
  if (offer.id === 'weekly-midsize-sedan') return 'sedan-business-blue';
  if (offer.id === 'weekly-compact-suv') return 'suv-crossover-navy';
  if (offer.id === 'special-executive-sedan') return 'luxury-flagship-obsidian';
  if (offer.id === 'monthly-family-mpv') return 'family-van-black';
  if (offer.id === 'special-sport-sedan') return 'sedan-midsize-silver';
  return 'economy-hatch-white';
}

function generateBookingRef(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `MTQ-${num}`;
}

export function BookingPage({
  lang,
  preset,
  onActionNotice,
  onNavigateCars,
  onNavigateHome,
}: BookingPageProps) {
  const t = BOOKING_CONTENT[lang];
  const fleet = CARS_CONTENT[lang];
  const isArabic = lang === 'ar';
  const NextArrow = isArabic ? ArrowLeft : ArrowRight;
  const PrevArrow = isArabic ? ArrowRight : ArrowLeft;
  const paymentTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (paymentTimerRef.current !== null) {
        window.clearTimeout(paymentTimerRef.current);
      }
    };
  }, []);

  // 4 dedicated checkout steps
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [pickupDate, setPickupDate] = useState<string>(() => preset?.pickupDate ?? getTodayIso());
  const [returnDate, setReturnDate] = useState<string>(() =>
    preset?.returnDate ??
    addDaysIso(
      preset?.pickupDate ?? getTodayIso(),
      preset?.offer?.category === 'monthly' ? 30 : preset?.offer?.category === 'weekly' ? 7 : 3
    )
  );
  const [pickupTime, setPickupTime] = useState<string>('12:00');
  const [filters, setFilters] = useState<FleetFilterState>(() => ({
    ...DEFAULT_FLEET_FILTERS,
    category: preset?.category ?? 'all',
  }));
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const [selectedCarId, setSelectedCarId] = useState<string>(() =>
    preset?.offer ? mapOfferToCarId(preset.offer) : ''
  );
  const [activeOffer, setActiveOffer] = useState<AppliedOfferPayload | null>(() => preset?.offer ?? null);

  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerIdNum, setCustomerIdNum] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [hasValidLicense, setHasValidLicense] = useState(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const [isPaying, setIsPaying] = useState(false);
  const [bookingRef, setBookingRef] = useState<string>(() => generateBookingRef());

  // Sync preset whenever the user navigates here from an Offer or Home CTA
  useEffect(() => {
    const today = getTodayIso();
    setStep(1);
    setErrorMsg(null);
    setFieldErrors({});
    setIsPaying(false);
    setIsFiltersOpen(false);
    setSelectedAddonIds([]);
    setPickupDate(preset?.pickupDate ?? today);
    setReturnDate(
      preset?.returnDate ??
        addDaysIso(
          preset?.pickupDate ?? today,
          preset?.offer?.category === 'monthly' ? 30 : preset?.offer?.category === 'weekly' ? 7 : 3
        )
    );
    setFilters({
      ...DEFAULT_FLEET_FILTERS,
      category: preset?.category ?? 'all',
    });
    if (preset?.offer) {
      setActiveOffer(preset.offer);
      setSelectedCarId(mapOfferToCarId(preset.offer));
    } else {
      setActiveOffer(null);
      setSelectedCarId('');
    }
  }, [preset]);

  function scrollToFlowTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goToStep(nextStep: 1 | 2 | 3 | 4) {
    setErrorMsg(null);
    setFieldErrors({});
    setStep(nextStep);
    scrollToFlowTop();
  }

  const filteredCars = useMemo(
    () => filterAndSortCars(fleet.cars, filters),
    [fleet.cars, filters]
  );

  const activeFilterCount = countActiveFleetFilters(filters);

  const selectedCar = useMemo(
    () => (selectedCarId ? fleet.cars.find((c) => c.id === selectedCarId) ?? null : null),
    [fleet.cars, selectedCarId]
  );

  const rawDays = diffDays(pickupDate, returnDate);
  const isDateInvalid = !pickupDate || !returnDate || rawDays <= 0;
  const effectiveDays = rawDays > 0 ? rawDays : 1;

  const pricing = useMemo(() => {
    if (!selectedCar) {
      return {
        months: 0,
        weeks: 0,
        days: 0,
        originalBase: 0,
        discountAmount: 0,
        baseAfterDiscount: 0,
        addons: 0,
        subtotal: 0,
        vat: 0,
        total: 0,
      };
    }
    const tiered = calcTieredBase(selectedCar, effectiveDays);
    const discountPct = activeOffer?.discountPercent ?? 0;
    const discountAmount = Math.round((tiered.total * discountPct) / 100);
    const baseAfterDiscount = tiered.total - discountAmount;
    const addonsTotal = selectedAddonIds.reduce((sum, id) => {
      const addon = t.addons.find((a) => a.id === id);
      if (!addon) return sum;
      return sum + (addon.billing === 'flat' ? addon.price : addon.price * effectiveDays);
    }, 0);
    const subtotal = baseAfterDiscount + addonsTotal;
    const vat = Math.round(subtotal * 0.15);
    const total = subtotal + vat;
    return {
      months: tiered.months,
      weeks: tiered.weeks,
      days: tiered.days,
      originalBase: tiered.total,
      discountAmount,
      baseAfterDiscount,
      addons: addonsTotal,
      subtotal,
      vat,
      total,
    };
  }, [selectedCar, effectiveDays, activeOffer, selectedAddonIds, t.addons]);

  const quickDurations: { days: number; label: string }[] = isArabic
    ? [
        { days: 1, label: 'يوم' },
        { days: 3, label: '3 أيام' },
        { days: 7, label: 'أسبوع' },
        { days: 14, label: 'أسبوعان' },
        { days: 30, label: 'شهر' },
      ]
    : [
        { days: 1, label: '1 Day' },
        { days: 3, label: '3 Days' },
        { days: 7, label: '1 Week' },
        { days: 14, label: '2 Weeks' },
        { days: 30, label: '1 Month' },
      ];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: fleet.cars.length };
    for (const c of fleet.cars) {
      counts[c.category] = (counts[c.category] ?? 0) + 1;
    }
    return counts;
  }, [fleet.cars]);

  function applyQuickDuration(days: number) {
    const base = pickupDate || getTodayIso();
    setPickupDate(base);
    setReturnDate(addDaysIso(base, days));
    setErrorMsg(null);
  }

  function handleCarToggle(car: CarItem) {
    if (!car.available) return;
    if (selectedCarId === car.id) {
      setSelectedCarId('');
      setErrorMsg(null);
      return;
    }
    if (selectedCarId && selectedCarId !== car.id) {
      return;
    }
    setSelectedCarId(car.id);
    setErrorMsg(null);
  }

  function handleContinueToStep2() {
    if (isDateInvalid) {
      setErrorMsg(t.step1.dateError);
      return;
    }
    if (!selectedCar || !selectedCar.available) {
      setErrorMsg(t.step1.carError);
      return;
    }
    goToStep(2);
  }

  function toggleAddon(id: string) {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleContinueToPayment(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const trimmedName = customerName.trim();
    const digitsPhone = customerPhone.replace(/\D/g, '');
    const trimmedEmail = customerEmail.trim();
    const digitsId = customerIdNum.replace(/\D/g, '');

    const nextFieldErrors: Record<string, boolean> = {};
    let firstMessage: string | null = null;

    if (trimmedName.length < 3) {
      nextFieldErrors.name = true;
      firstMessage = firstMessage ?? t.step2.nameError;
    }
    if (digitsPhone.length < 9) {
      nextFieldErrors.phone = true;
      firstMessage = firstMessage ?? t.step2.phoneError;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextFieldErrors.email = true;
      firstMessage = firstMessage ?? t.step2.emailError;
    }
    if (digitsId.length !== 10) {
      nextFieldErrors.id = true;
      firstMessage = firstMessage ?? t.step2.idError;
    }
    if (!hasValidLicense) {
      nextFieldErrors.license = true;
      firstMessage = firstMessage ?? t.step2.licenseError;
    }

    if (Object.keys(nextFieldErrors).length > 0) {
      setFieldErrors(nextFieldErrors);
      setErrorMsg(firstMessage ?? t.step2.validationError);
      return;
    }

    goToStep(3);
  }

  function handleAlRajhiPayment() {
    if (isPaying) return;
    setIsPaying(true);
    if (paymentTimerRef.current !== null) {
      window.clearTimeout(paymentTimerRef.current);
    }
    paymentTimerRef.current = window.setTimeout(() => {
      paymentTimerRef.current = null;
      setBookingRef(generateBookingRef());
      setIsPaying(false);
      setStep(4);
      scrollToFlowTop();
    }, 1150);
  }

  function handleStartFresh() {
    const today = getTodayIso();
    setStep(1);
    setPickupDate(today);
    setReturnDate(addDaysIso(today, 3));
    setPickupTime('12:00');
    setFilters(DEFAULT_FLEET_FILTERS);
    setActiveOffer(null);
    setSelectedCarId('');
    setSelectedAddonIds([]);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerEmail('');
    setCustomerIdNum('');
    setCustomerNotes('');
    setHasValidLicense(false);
    setErrorMsg(null);
    setFieldErrors({});
    scrollToFlowTop();
  }

  async function handleCopySummary() {
    if (!selectedCar) return;
    const selectedAddonTitles = selectedAddonIds
      .map((id) => t.addons.find((a) => a.id === id)?.title)
      .filter(Boolean)
      .join('، ');

    const lines = [
      isArabic ? 'ملخص حجز — المنطلق الأول لتأجير السيارات' : 'Booking Summary — Al-Montalaq First',
      `${t.receipt.refLabel}: ${bookingRef}`,
      `${t.receipt.vehicleLabel}: ${selectedCar.name} (${selectedCar.year})`,
      activeOffer ? `${t.receipt.offerLabel}: ${activeOffer.title} (-${activeOffer.discountPercent}%)` : null,
      `${t.receipt.locationLabel}: ${t.locationValue}`,
      `${t.receipt.scheduleLabel}: ${pickupDate} → ${returnDate} (${t.summary.daysLabel(effectiveDays)}) · ${pickupTime}`,
      `${t.receipt.customerLabel}: ${customerName} · ${customerPhone}`,
      `${t.receipt.addonsLabel}: ${selectedAddonTitles || t.receipt.noAddons}`,
      `${t.receipt.paymentMethodLabel}: ${t.payment.methodName}`,
      `${t.summary.totalLabel}: ${formatPrice(pricing.total)} ${t.currencyLabel}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      onActionNotice(t.receipt.copiedNotice);
    } catch {
      onActionNotice(t.receipt.copiedNotice);
    }
  }

  const stepItems: { num: 1 | 2 | 3 | 4; code: string; label: string }[] = [
    { num: 1, code: '01', label: t.steps.vehicle },
    { num: 2, code: '02', label: t.steps.details },
    { num: 3, code: '03', label: t.steps.payment },
    { num: 4, code: '04', label: t.steps.confirm },
  ];

  const selectedAddonsDetailed = selectedAddonIds
    .map((id) => t.addons.find((a) => a.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section
      dir={t.dir}
      className="min-h-[calc(100vh-140px)] overflow-x-clip bg-white px-4 pt-6 pb-14 sm:px-6 sm:pt-8 sm:pb-16 lg:px-8"
      style={{
        fontFamily: isArabic
          ? '"Cairo", system-ui, -apple-system, sans-serif'
          : '"Inter", system-ui, -apple-system, sans-serif',
      }}
    >
      <div className="mx-auto max-w-[1240px]">
        {/* ================= ASYMMETRIC SPLIT MASTHEAD ================= */}
        <header className="flex flex-col gap-5 pb-7 sm:pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 text-[12.5px] font-extrabold text-[#A84E17]">
              <span className="h-[2px] w-7 bg-[#C86A2B]" aria-hidden="true" />
              <span>{t.header.eyebrow}</span>
            </div>
            <h1 className="mt-2.5 text-[clamp(1.65rem,3.6vw,2.65rem)] font-black leading-[1.2] tracking-tight text-[#0A0A0A]">
              {t.header.title}
            </h1>
            <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#4A433D] sm:text-[15.5px]">
              {t.header.subtitle}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <div className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border-2 border-[#0A0A0A]/14 bg-[#FAF7F2] px-3.5 py-2 text-[12.5px] font-bold text-[#0A0A0A]">
              <MapPin className="h-4 w-4 shrink-0 text-[#B4561C]" />
              <span>{t.locationValue}</span>
            </div>
            <button
              type="button"
              onClick={onNavigateCars}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#0A0A0A] bg-white px-4 text-[13px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white active:scale-[0.98]"
            >
              <CarFront className="h-4 w-4 shrink-0" />
              <span>{t.header.browseCars}</span>
            </button>
          </div>
        </header>

        {/* ================= ARCHITECTURAL 4-STEP PROGRESS RAIL ================= */}
        <nav
          aria-label={isArabic ? 'خطوات الحجز' : 'Booking steps'}
          className="border-y-2 border-[#0A0A0A]/12 py-3.5 sm:py-4"
        >
          <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
            {stepItems.map((item) => {
              const isActive = step === item.num;
              const isCompleted = step > item.num;
              const canJump = isCompleted && step < 4 && !isPaying;
              return (
                <li key={item.num} className="min-w-0">
                  <button
                    type="button"
                    disabled={!canJump}
                    onClick={() => canJump && goToStep(item.num)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`group relative flex w-full items-center gap-2.5 rounded-xl border-2 px-3 py-2.5 text-start transition-all sm:gap-3 sm:px-3.5 ${
                      isActive
                        ? 'border-[#C86A2B] bg-[#FAF7F2] text-[#0A0A0A]'
                        : isCompleted
                        ? 'cursor-pointer border-[#C86A2B]/35 bg-white text-[#0A0A0A] hover:border-[#C86A2B]'
                        : 'cursor-default border-[#0A0A0A]/10 bg-white text-[#756A61]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 text-[12px] font-black tabular-nums transition-colors ${
                        isActive
                          ? 'border-[#0A0A0A]/80 text-[#0A0A0A]'
                          : isCompleted
                          ? 'border-[#C86A2B] bg-[#C86A2B]/12 text-[#A84E17]'
                          : 'border-[#0A0A0A]/15 bg-[#F7F5F2] text-[#756A61]'
                      }`}
                      style={isActive ? COPPER_CTA_STYLE : undefined}
                    >
                      {isCompleted ? (
                        <Check className="h-4 w-4" strokeWidth={3} />
                      ) : (
                        item.code
                      )}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`block truncate text-[12.5px] sm:text-[13.5px] ${
                          isActive ? 'font-black text-[#0A0A0A]' : isCompleted ? 'font-extrabold text-[#0A0A0A]' : 'font-bold text-[#756A61]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* ================= MAIN WORKSPACE ================= */}
        {step < 4 ? (
          <div className="mt-7 grid grid-cols-1 gap-7 lg:mt-8 lg:grid-cols-12 lg:items-start lg:gap-8">
            {/* ---------- PRIMARY FLOW COLUMN ---------- */}
            <div className="min-w-0 space-y-6 lg:col-span-8">
              {/* Applied Offer Strip (when arriving from OffersPage) */}
              {activeOffer && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#C86A2B]/55 bg-[#FAF7F2] p-3.5 sm:p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#0A0A0A]/75 text-[#0A0A0A]"
                      style={COPPER_CTA_STYLE}
                    >
                      <Tag className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11.5px] font-extrabold text-[#A84E17]">
                        {isArabic
                          ? `عرض مفعّل تلقائياً · خصم ${activeOffer.discountPercent}%`
                          : `Offer Applied · ${activeOffer.discountPercent}% OFF`}
                      </p>
                      <p className="truncate text-[14px] font-black text-[#0A0A0A]">
                        {activeOffer.title}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveOffer(null);
                      onActionNotice(isArabic ? 'تمت إزالة العرض من الحجز' : 'Offer removed from booking');
                    }}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border-2 border-[#0A0A0A]/20 bg-white px-3 text-[12px] font-bold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
                  >
                    <X className="h-3.5 w-3.5" />
                    <span>{isArabic ? 'إزالة العرض' : 'Remove'}</span>
                  </button>
                </div>
              )}

              {/* Global Validation Alert (inline above active step content) */}
              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border-2 border-[#DC2626] bg-[#FEF2F2] px-4 py-3 text-[13px] font-extrabold text-[#B91C1C]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* ============== STEP 1: VEHICLE & DATES ============== */}
              {step === 1 && (
                <div className="space-y-7">
                  {/* Schedule & Location Card */}
                  <div className="overflow-hidden rounded-2xl border-2 border-[#0A0A0A]/14 bg-white">
                    <div
                      className="h-1 w-full"
                      style={{ background: 'linear-gradient(90deg, #C86A2B 0%, #F3A86E 50%, #C86A2B 100%)' }}
                      aria-hidden="true"
                    />
                    <div className="p-4 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#0A0A0A]/10 pb-3.5">
                        <div className="flex items-center gap-2 text-[14.5px] font-black text-[#0A0A0A]">
                          <Calendar className="h-4 w-4 text-[#B4561C]" strokeWidth={2.5} />
                          <span>{isArabic ? 'تفاصيل الموعد وموقع الاستلام' : 'Schedule & Pickup Location'}</span>
                        </div>
                        <span className="text-[12px] font-extrabold text-[#A84E17]">
                          {isDateInvalid
                            ? isArabic
                              ? 'تحقق من التواريخ'
                              : 'Check dates'
                            : t.summary.daysLabel(effectiveDays)}
                        </span>
                      </div>

                      {/* Fixed Riyadh Location Banner (NO branch dropdown!) */}
                      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border-2 border-[#0A0A0A]/10 bg-[#FAF7F2] px-3.5 py-3">
                        <MapPin className="h-4 w-4 shrink-0 text-[#B4561C]" strokeWidth={2.5} />
                        <div className="min-w-0 flex-1">
                          <span className="block text-[11px] font-bold text-[#756A61]">
                            {t.step1.pickupLocationLabel}
                          </span>
                          <span className="block text-[13.5px] font-black text-[#0A0A0A]">
                            {t.locationValue}
                          </span>
                        </div>
                        <span className="text-[11.5px] font-bold text-[#4A433D]">
                          {isArabic ? 'استلام مباشر' : 'Direct Pickup'}
                        </span>
                      </div>

                      {/* Date & Time Grid */}
                      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                        <label className="block min-w-0">
                          <span className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#0A0A0A]">
                            <Calendar className="h-3.5 w-3.5 text-[#B4561C]" />
                            {t.step1.pickupDateLabel}
                          </span>
                          <input
                            type="date"
                            dir="ltr"
                            value={pickupDate}
                            min={getTodayIso()}
                            onChange={(e) => {
                              setPickupDate(e.target.value);
                              setErrorMsg(null);
                            }}
                            className="min-h-[48px] w-full min-w-0 rounded-xl border-2 border-[#0A0A0A]/18 bg-white px-3 text-[13.5px] font-bold text-[#0A0A0A] outline-none transition-colors focus:border-[#C86A2B]"
                          />
                        </label>

                        <label className="block min-w-0">
                          <span className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#0A0A0A]">
                            <Calendar className="h-3.5 w-3.5 text-[#B4561C]" />
                            {t.step1.returnDateLabel}
                          </span>
                          <input
                            type="date"
                            dir="ltr"
                            value={returnDate}
                            min={pickupDate || getTodayIso()}
                            onChange={(e) => {
                              setReturnDate(e.target.value);
                              setErrorMsg(null);
                            }}
                            className={`min-h-[48px] w-full min-w-0 rounded-xl border-2 bg-white px-3 text-[13.5px] font-bold text-[#0A0A0A] outline-none transition-colors ${
                              isDateInvalid
                                ? 'border-[#DC2626] bg-[#FEF2F2]/40'
                                : 'border-[#0A0A0A]/18 focus:border-[#C86A2B]'
                            }`}
                          />
                        </label>

                        <label className="block min-w-0">
                          <span className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#0A0A0A]">
                            <Clock className="h-3.5 w-3.5 text-[#B4561C]" />
                            {t.step1.pickupTimeLabel}
                          </span>
                          <select
                            dir="ltr"
                            value={pickupTime}
                            onChange={(e) => setPickupTime(e.target.value)}
                            className="min-h-[48px] w-full min-w-0 cursor-pointer rounded-xl border-2 border-[#0A0A0A]/18 bg-white px-3 text-[13.5px] font-bold text-[#0A0A0A] outline-none transition-colors focus:border-[#C86A2B]"
                          >
                            {t.times.map((time) => (
                              <option key={time} value={time}>
                                {time}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>

                      {/* Quick Duration Selector Strip */}
                      <div className="mt-4 border-t border-[#0A0A0A]/10 pt-3.5">
                        <span className="mb-2 block text-[11.5px] font-bold text-[#756A61]">
                          {t.step1.quickDurationLabel}
                        </span>
                        <div className="montalaq-offers-hscroll flex gap-2 overflow-x-auto pb-2.5">
                          {quickDurations.map((presetDur) => {
                            const active = !isDateInvalid && effectiveDays === presetDur.days;
                            return (
                              <button
                                key={presetDur.days}
                                type="button"
                                onClick={() => applyQuickDuration(presetDur.days)}
                                className={`min-h-[38px] shrink-0 cursor-pointer rounded-xl border-2 px-3.5 text-[12.5px] font-extrabold whitespace-nowrap transition-colors ${
                                  active
                                    ? 'border-[#0A0A0A]/80 text-[#0A0A0A]'
                                    : 'border-[#0A0A0A]/14 bg-[#FAF7F2] text-[#4A433D] hover:border-[#C86A2B] hover:text-[#0A0A0A]'
                                }`}
                                style={active ? COPPER_CTA_STYLE : undefined}
                              >
                                {presetDur.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {isDateInvalid && (
                        <p className="mt-2 flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#DC2626]">
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          <span>{t.step1.dateError}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Vehicle Selection Section */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="text-[19px] font-black text-[#0A0A0A] sm:text-[21px]">
                          {t.step1.chooseCarTitle}
                        </h2>
                        <p className="mt-0.5 text-[13px] font-semibold text-[#756A61]">
                          {t.step1.chooseCarHint}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {selectedCar && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCarId('');
                              setErrorMsg(null);
                            }}
                            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#C86A2B] bg-[#FAF7F2] px-3.5 text-[12.5px] font-extrabold text-[#A84E17] transition-colors hover:bg-[#C86A2B]/15"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span>{isArabic ? 'تغيير السيارة' : 'Change Car'}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setIsFiltersOpen(true)}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-white px-4 text-[12.5px] font-extrabold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white"
                        >
                          <SlidersHorizontal className="h-3.5 w-3.5 text-[#C86A2B]" />
                          <span>{t.step1.filtersCta}</span>
                          {activeFilterCount > 0 && (
                            <span
                              className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-md px-1 text-[11px] font-black text-[#0A0A0A]"
                              style={COPPER_CTA_STYLE}
                            >
                              {activeFilterCount}
                            </span>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Quick Category Dock with Sculpted Copper Scrollbar */}
                    <div className="rounded-2xl border-2 border-[#0A0A0A]/10 bg-[#FAF7F2] px-3 pt-3 pb-1 sm:px-4">
                      <div className="montalaq-offers-hscroll flex gap-2 overflow-x-auto pb-2.5">
                        {fleet.categories.map((cat) => {
                          const isActive = filters.category === cat.id;
                          const count = categoryCounts[cat.id] ?? 0;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => {
                                setFilters((prev) => ({ ...prev, category: cat.id }));
                                if (cat.id !== 'all') {
                                  const keepCar = fleet.cars.find(
                                    (c) => c.id === selectedCarId && c.category === cat.id
                                  );
                                  if (!keepCar) setSelectedCarId('');
                                }
                              }}
                              className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-2 rounded-xl border-2 px-3.5 text-[12.5px] font-extrabold whitespace-nowrap transition-colors ${
                                isActive
                                  ? 'border-[#0A0A0A]/80 text-[#0A0A0A]'
                                  : 'border-[#0A0A0A]/12 bg-white text-[#4A433D] hover:border-[#C86A2B] hover:text-[#0A0A0A]'
                              }`}
                              style={isActive ? COPPER_CTA_STYLE : undefined}
                            >
                              <span>{cat.label}</span>
                              <span
                                className={`text-[11px] font-black tabular-nums ${
                                  isActive ? 'text-[#0A0A0A]/80' : 'text-[#A84E17]'
                                }`}
                              >
                                {String(count).padStart(2, '0')}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Cars Grid */}
                    {filteredCars.length === 0 ? (
                      <div className="rounded-2xl border-2 border-dashed border-[#0A0A0A]/20 bg-[#FAF7F2] px-5 py-12 text-center">
                        <CarFront className="mx-auto h-9 w-9 text-[#B4561C]" strokeWidth={1.8} />
                        <h3 className="mt-3 text-[16px] font-black text-[#0A0A0A]">
                          {t.step1.noCarsTitle}
                        </h3>
                        <p className="mt-1 text-[13px] font-semibold text-[#756A61]">
                          {t.step1.noCarsDesc}
                        </p>
                        <button
                          type="button"
                          onClick={() => setFilters(DEFAULT_FLEET_FILTERS)}
                          className="mt-4 inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-xl border-2 border-[#0A0A0A] bg-white px-5 text-[13px] font-extrabold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white"
                        >
                          {t.step1.resetFiltersCta}
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {filteredCars.map((car) => {
                          const isSelected = selectedCarId === car.id;
                          const isLockedByOther = Boolean(selectedCarId) && !isSelected;
                          const isDisabled = !car.available || isLockedByOther;
                          const carTier = calcTieredBase(car, effectiveDays);

                          return (
                            <article
                              key={car.id}
                              onClick={() => handleCarToggle(car)}
                              role="button"
                              tabIndex={isDisabled ? -1 : 0}
                              aria-pressed={isSelected}
                              aria-disabled={isDisabled}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handleCarToggle(car);
                                }
                              }}
                              className={`group relative flex flex-col overflow-hidden rounded-2xl border-2 transition-all ${
                                isSelected
                                  ? 'cursor-pointer border-[#C86A2B] bg-[#FAF7F2] shadow-[0_14px_32px_-20px_rgba(200,106,43,0.45)]'
                                  : isDisabled
                                  ? 'cursor-not-allowed border-[#0A0A0A]/10 bg-white opacity-60'
                                  : 'cursor-pointer border-[#0A0A0A]/14 bg-white hover:border-[#0A0A0A]'
                              }`}
                            >
                              {/* Editorial Top Index Strip (Unobstructed photo below!) */}
                              <div className="flex items-center justify-between gap-2 border-b border-[#0A0A0A]/10 px-4 py-2.5 text-[11.5px]">
                                <span className="font-extrabold text-[#A84E17]">
                                  {car.categoryLabel} · {car.year}
                                </span>
                                {isSelected ? (
                                  <span className="inline-flex items-center gap-1 font-black text-[#A84E17]">
                                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                    {t.step1.selectedText}
                                  </span>
                                ) : !car.available ? (
                                  <span className="font-bold text-[#756A61]">
                                    {t.step1.unavailableText}
                                  </span>
                                ) : isLockedByOther ? (
                                  <span className="inline-flex items-center gap-1 font-bold text-[#756A61]">
                                    <Lock className="h-3 w-3" />
                                    {isArabic ? 'مغلقة' : 'Locked'}
                                  </span>
                                ) : (
                                  <span className="font-bold text-[#4A433D]">
                                    {car.brand}
                                  </span>
                                )}
                              </div>

                              {/* Clean Studio Image (zero overlays / zero arrows) */}
                              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F3EF]">
                                <img
                                  src={car.image}
                                  alt={car.imageAlt}
                                  referrerPolicy="no-referrer"
                                  className={`h-full w-full object-cover transition-transform duration-300 ${
                                    !isDisabled ? 'group-hover:scale-[1.03]' : 'grayscale-[25%]'
                                  }`}
                                />
                              </div>

                              {/* Card Body */}
                              <div className="flex flex-1 flex-col p-4">
                                <h3 className="text-[16px] font-black text-[#0A0A0A]">
                                  {car.name}
                                </h3>
                                <p className="mt-0.5 text-[12px] font-semibold text-[#756A61]">
                                  {car.trim}
                                </p>

                                {/* 3-Cell Hairline Specs */}
                                <div className="mt-3 grid grid-cols-3 rounded-xl border border-[#0A0A0A]/10 bg-white/80 py-2 text-center text-[11px] font-bold text-[#4A433D]">
                                  <div className="flex items-center justify-center gap-1 px-1">
                                    <Users className="h-3.5 w-3.5 text-[#B4561C]" />
                                    <span className="tabular-nums">{car.seats}</span>
                                  </div>
                                  <div className="flex items-center justify-center gap-1 border-s border-[#0A0A0A]/10 px-1">
                                    <Briefcase className="h-3.5 w-3.5 text-[#B4561C]" />
                                    <span className="tabular-nums">{car.bags}</span>
                                  </div>
                                  <div className="flex items-center justify-center gap-1 border-s border-[#0A0A0A]/10 px-1">
                                    <Gauge className="h-3.5 w-3.5 text-[#B4561C]" />
                                    <span className="truncate">{car.transmission}</span>
                                  </div>
                                </div>

                                {/* Price & Action Row */}
                                <div className="mt-4 flex flex-wrap items-end justify-between gap-2 border-t border-[#0A0A0A]/10 pt-3">
                                  <div>
                                    <span className="block text-[11px] font-bold text-[#756A61]">
                                      {formatPrice(car.dailyPrice)} {t.currencyLabel} {t.step1.perDay}
                                    </span>
                                    <span
                                      dir="ltr"
                                      className="mt-0.5 block text-[17px] font-black tabular-nums text-[#0A0A0A]"
                                    >
                                      {formatPrice(carTier.total)} {t.currencyLabel}
                                    </span>
                                  </div>

                                  <span
                                    className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border-2 px-3.5 text-[12px] font-extrabold transition-colors ${
                                      isSelected
                                        ? 'border-[#0A0A0A]/80 text-[#0A0A0A]'
                                        : isDisabled
                                        ? 'border-[#0A0A0A]/12 bg-[#F5F3EF] text-[#756A61]'
                                        : 'border-[#0A0A0A] bg-white text-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-white'
                                    }`}
                                    style={isSelected ? COPPER_CTA_STYLE : undefined}
                                  >
                                    {isSelected
                                      ? t.step1.deselectHint
                                      : !car.available
                                      ? t.step1.unavailableText
                                      : isLockedByOther
                                      ? isArabic
                                        ? 'ألغِ الحالي للتبديل'
                                        : 'Unlock to switch'
                                      : t.step1.selectText}
                                  </span>
                                </div>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ============== STEP 2: ADD-ONS & DRIVER DETAILS ============== */}
              {step === 2 && selectedCar && (
                <form id="booking-details-form" onSubmit={handleContinueToPayment} noValidate className="space-y-7">
                  {/* Optional Add-ons */}
                  <div className="rounded-2xl border-2 border-[#0A0A0A]/14 bg-white p-4 sm:p-6">
                    <div className="border-b-2 border-[#0A0A0A]/10 pb-3.5">
                      <h2 className="text-[19px] font-black text-[#0A0A0A]">
                        {t.step2.addonsTitle}
                      </h2>
                      <p className="mt-0.5 text-[13px] font-semibold text-[#756A61]">
                        {t.step2.addonsSubtitle}
                      </p>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {t.addons.map((addon) => {
                        const checked = selectedAddonIds.includes(addon.id);
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() => toggleAddon(addon.id)}
                            className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border-2 p-3.5 text-start transition-all ${
                              checked
                                ? 'border-[#C86A2B] bg-[#FAF7F2]'
                                : 'border-[#0A0A0A]/12 bg-white hover:border-[#0A0A0A]/45'
                            }`}
                          >
                            <div className="flex min-w-0 items-start gap-2.5">
                              <span
                                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                                  checked
                                    ? 'border-[#0A0A0A]/80 text-[#0A0A0A]'
                                    : 'border-[#0A0A0A]/25 bg-white'
                                }`}
                                style={checked ? COPPER_CTA_STYLE : undefined}
                              >
                                {checked && <Check className="h-3.5 w-3.5" strokeWidth={3.2} />}
                              </span>
                              <div className="min-w-0">
                                <span className="block text-[13.5px] font-black text-[#0A0A0A]">
                                  {addon.title}
                                </span>
                                <span className="mt-0.5 block text-[12px] leading-snug text-[#756A61]">
                                  {addon.desc}
                                </span>
                              </div>
                            </div>

                            <div className="shrink-0 text-end">
                              <span dir="ltr" className="block text-[13.5px] font-black tabular-nums text-[#A84E17]">
                                +{formatPrice(addon.price)} {t.currencyLabel}
                              </span>
                              <span className="block text-[10.5px] font-bold text-[#756A61]">
                                {addon.billing === 'flat' ? t.step2.flatLabel : t.step2.perDayLabel}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Driver Details Form */}
                  <div className="rounded-2xl border-2 border-[#0A0A0A]/14 bg-white p-4 sm:p-6">
                    <div className="border-b-2 border-[#0A0A0A]/10 pb-3.5">
                      <h2 className="text-[19px] font-black text-[#0A0A0A]">
                        {t.step2.customerTitle}
                      </h2>
                      <p className="mt-0.5 text-[13px] font-semibold text-[#756A61]">
                        {t.step2.customerSubtitle}
                      </p>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block min-w-0">
                        <span className="mb-1.5 block text-[12.5px] font-extrabold text-[#0A0A0A]">
                          {t.step2.nameLabel} <span className="text-[#DC2626]">*</span>
                        </span>
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => {
                            setCustomerName(e.target.value);
                            if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: false }));
                          }}
                          placeholder={t.step2.namePlaceholder}
                          className={`min-h-[48px] w-full rounded-xl border-2 px-3.5 text-[13.5px] font-bold text-[#0A0A0A] outline-none transition-colors placeholder:font-semibold placeholder:text-[#756A61]/70 ${
                            fieldErrors.name
                              ? 'border-[#DC2626] bg-[#FEF2F2]/40'
                              : 'border-[#0A0A0A]/16 bg-white focus:border-[#C86A2B]'
                          }`}
                        />
                      </label>

                      <label className="block min-w-0">
                        <span className="mb-1.5 block text-[12.5px] font-extrabold text-[#0A0A0A]">
                          {t.step2.phoneLabel} <span className="text-[#DC2626]">*</span>
                        </span>
                        <input
                          type="tel"
                          dir="ltr"
                          value={customerPhone}
                          onChange={(e) => {
                            setCustomerPhone(e.target.value);
                            if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: false }));
                          }}
                          placeholder={t.step2.phonePlaceholder}
                          className={`min-h-[48px] w-full rounded-xl border-2 px-3.5 text-end text-[13.5px] font-bold tabular-nums text-[#0A0A0A] outline-none transition-colors placeholder:font-semibold placeholder:text-[#756A61]/70 ${
                            fieldErrors.phone
                              ? 'border-[#DC2626] bg-[#FEF2F2]/40'
                              : 'border-[#0A0A0A]/16 bg-white focus:border-[#C86A2B]'
                          }`}
                        />
                      </label>

                      <label className="block min-w-0">
                        <span className="mb-1.5 block text-[12.5px] font-extrabold text-[#0A0A0A]">
                          {t.step2.emailLabel} <span className="text-[#DC2626]">*</span>
                        </span>
                        <input
                          type="email"
                          dir="ltr"
                          value={customerEmail}
                          onChange={(e) => {
                            setCustomerEmail(e.target.value);
                            if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: false }));
                          }}
                          placeholder={t.step2.emailPlaceholder}
                          className={`min-h-[48px] w-full rounded-xl border-2 px-3.5 text-end text-[13.5px] font-bold text-[#0A0A0A] outline-none transition-colors placeholder:font-semibold placeholder:text-[#756A61]/70 ${
                            fieldErrors.email
                              ? 'border-[#DC2626] bg-[#FEF2F2]/40'
                              : 'border-[#0A0A0A]/16 bg-white focus:border-[#C86A2B]'
                          }`}
                        />
                      </label>

                      <label className="block min-w-0">
                        <span className="mb-1.5 block text-[12.5px] font-extrabold text-[#0A0A0A]">
                          {t.step2.idLabel} <span className="text-[#DC2626]">*</span>
                        </span>
                        <input
                          type="text"
                          dir="ltr"
                          inputMode="numeric"
                          maxLength={10}
                          value={customerIdNum}
                          onChange={(e) => {
                            setCustomerIdNum(e.target.value.replace(/\D/g, '').slice(0, 10));
                            if (fieldErrors.id) setFieldErrors((p) => ({ ...p, id: false }));
                          }}
                          placeholder={t.step2.idPlaceholder}
                          className={`min-h-[48px] w-full rounded-xl border-2 px-3.5 text-end text-[13.5px] font-bold tabular-nums text-[#0A0A0A] outline-none transition-colors placeholder:font-semibold placeholder:text-[#756A61]/70 ${
                            fieldErrors.id
                              ? 'border-[#DC2626] bg-[#FEF2F2]/40'
                              : 'border-[#0A0A0A]/16 bg-white focus:border-[#C86A2B]'
                          }`}
                        />
                      </label>

                      <label className="block min-w-0 sm:col-span-2">
                        <span className="mb-1.5 block text-[12.5px] font-extrabold text-[#0A0A0A]">
                          {t.step2.notesLabel}{' '}
                          <span className="text-[11.5px] font-semibold text-[#756A61]">
                            {t.step2.optionalTag}
                          </span>
                        </span>
                        <textarea
                          rows={3}
                          value={customerNotes}
                          onChange={(e) => setCustomerNotes(e.target.value)}
                          placeholder={t.step2.notesPlaceholder}
                          className="w-full rounded-xl border-2 border-[#0A0A0A]/16 bg-white px-3.5 py-2.5 text-[13.5px] font-semibold text-[#0A0A0A] outline-none transition-colors placeholder:text-[#756A61]/70 focus:border-[#C86A2B]"
                        />
                      </label>
                    </div>

                    {/* License Confirmation */}
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={hasValidLicense}
                      onClick={() => {
                        setHasValidLicense((v) => !v);
                        if (fieldErrors.license) setFieldErrors((p) => ({ ...p, license: false }));
                      }}
                      className={`mt-5 flex w-full cursor-pointer items-center gap-3 rounded-xl border-2 p-3.5 text-start transition-colors ${
                        fieldErrors.license
                          ? 'border-[#DC2626] bg-[#FEF2F2]/50'
                          : hasValidLicense
                          ? 'border-[#C86A2B] bg-[#FAF7F2]'
                          : 'border-[#0A0A0A]/14 bg-[#FAF7F2]/60 hover:border-[#0A0A0A]/40'
                      }`}
                    >
                      <span
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                          hasValidLicense
                            ? 'border-[#0A0A0A]/80 text-[#0A0A0A]'
                            : 'border-[#0A0A0A]/30 bg-white'
                        }`}
                        style={hasValidLicense ? COPPER_CTA_STYLE : undefined}
                      >
                        {hasValidLicense && <Check className="h-3.5 w-3.5" strokeWidth={3.2} />}
                      </span>
                      <span className="text-[13px] font-bold leading-snug text-[#0A0A0A]">
                        {t.step2.licenseConfirmLabel} <span className="text-[#DC2626]">*</span>
                      </span>
                    </button>
                  </div>
                </form>
              )}

              {/* ============== STEP 3: AL RAJHI BANK PAYMENT ============== */}
              {step === 3 && selectedCar && (
                <div className="overflow-hidden rounded-2xl border-2 border-[#002D72]/25 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#002D72]/12 bg-[#F4F7FC] px-5 py-4 sm:px-7">
                    <AlRajhiLogo />
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-[#002D72]">
                      <ShieldCheck className="h-4 w-4 text-[#0A3D8C]" />
                      {isArabic ? 'بوابة دفع آمنة' : 'Secure Checkout'}
                    </span>
                  </div>

                  <div className="p-5 sm:p-8">
                    <h2 className="text-[20px] font-black text-[#0A0A0A] sm:text-[23px]">
                      {t.payment.title}
                    </h2>
                    <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-[#4A433D]">
                      {t.payment.subtitle}
                    </p>

                    <dl className="mt-6 space-y-3 rounded-2xl border-2 border-[#0A0A0A]/10 bg-[#FAF7F2] p-4 text-[13.5px] sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <dt className="font-bold text-[#756A61]">{t.receipt.vehicleLabel}</dt>
                        <dd className="font-black text-[#0A0A0A]">
                          {selectedCar.name} ({selectedCar.year})
                        </dd>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <dt className="font-bold text-[#756A61]">{t.receipt.customerLabel}</dt>
                        <dd className="font-black text-[#0A0A0A]">{customerName}</dd>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <dt className="font-bold text-[#756A61]">{t.receipt.locationLabel}</dt>
                        <dd className="font-black text-[#0A0A0A]">{t.locationValue}</dd>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <dt className="font-bold text-[#756A61]">{t.receipt.scheduleLabel}</dt>
                        <dd dir="ltr" className="font-bold tabular-nums text-[#0A0A0A]">
                          {pickupDate} → {returnDate} · {pickupTime}
                        </dd>
                      </div>
                      {activeOffer && pricing.discountAmount > 0 && (
                        <div className="flex items-center justify-between gap-2 text-[#B91C1C]">
                          <dt className="font-bold">{t.summary.discountLabel(activeOffer.discountPercent)}</dt>
                          <dd dir="ltr" className="font-black tabular-nums">
                            -{formatPrice(pricing.discountAmount)} {t.currencyLabel}
                          </dd>
                        </div>
                      )}
                      <div className="flex items-baseline justify-between gap-2 border-t-2 border-[#0A0A0A]/12 pt-3.5">
                        <dt className="text-[15px] font-black text-[#0A0A0A]">
                          {t.payment.amountDueLabel}
                        </dt>
                        <dd dir="ltr" className="text-[24px] font-black tabular-nums text-[#002D72]">
                          {formatPrice(pricing.total)} {t.currencyLabel}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      disabled={isPaying}
                      onClick={handleAlRajhiPayment}
                      className="mt-6 flex min-h-[60px] w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-[#002D72] bg-gradient-to-b from-[#0A3D8C] to-[#00255E] px-5 py-3.5 text-white shadow-[0_14px_28px_-14px_rgba(0,45,114,0.55)] transition-all hover:from-[#0C47A3] hover:to-[#002D72] active:scale-[0.985] disabled:cursor-wait disabled:opacity-90"
                    >
                      {isPaying ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin text-white" />
                          <span className="text-[14.5px] font-extrabold">
                            {t.payment.processingLabel}
                          </span>
                        </>
                      ) : (
                        <>
                          <AlRajhiLogo light />
                          <span className="hidden h-6 w-px bg-white/30 sm:block" aria-hidden="true" />
                          <span className="text-[14.5px] font-extrabold sm:text-[15px]">
                            {t.payment.payCta}
                          </span>
                        </>
                      )}
                    </button>

                    <p className="mt-3.5 flex items-center justify-center gap-1.5 text-center text-[12px] font-semibold text-[#756A61]">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#B4561C]" />
                      <span>{t.payment.safeNote}</span>
                    </p>

                    <div className="mt-5 text-center">
                      <button
                        type="button"
                        disabled={isPaying}
                        onClick={() => goToStep(2)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#0A0A0A]/22 bg-white px-5 text-[13px] font-extrabold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] disabled:opacity-50"
                      >
                        <PrevArrow className="h-4 w-4 shrink-0" />
                        <span>{t.payment.backCta}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ---------- STICKY ORDER SUMMARY SIDEBAR (Desktop) / INLINE (Mobile) ---------- */}
            <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border-2 border-[#0A0A0A]/16 bg-[#FAF7F2]">
                <div
                  className="h-1.5 w-full"
                  style={{ background: 'linear-gradient(90deg, #C86A2B 0%, #F3A86E 50%, #C86A2B 100%)' }}
                  aria-hidden="true"
                />

                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 border-b-2 border-[#0A0A0A]/10 pb-3">
                    <h2 className="text-[15.5px] font-black text-[#0A0A0A]">
                      {t.summary.title}
                    </h2>
                    {selectedCar && !isDateInvalid && (
                      <span className="text-[12px] font-extrabold text-[#A84E17]">
                        {t.summary.daysLabel(effectiveDays)}
                      </span>
                    )}
                  </div>

                  {!selectedCar ? (
                    <div className="py-7 text-center">
                      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#C86A2B]/35 bg-white text-[#B4561C]">
                        <CarFront className="h-6 w-6" strokeWidth={2} />
                      </span>
                      <p className="mt-3 text-[14.5px] font-black text-[#0A0A0A]">
                        {t.summary.emptyTitle}
                      </p>
                      <p className="mx-auto mt-1 max-w-[240px] text-[12.5px] leading-relaxed text-[#756A61]">
                        {t.summary.emptyHint}
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Selected Vehicle Mini Card */}
                      <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#0A0A0A]/12 bg-white p-2.5">
                        <img
                          src={selectedCar.image}
                          alt={selectedCar.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-14 w-20 shrink-0 rounded-lg bg-[#F5F3EF] object-cover"
                        />
                        <div className="min-w-0">
                          <span className="block text-[11px] font-extrabold text-[#A84E17]">
                            {selectedCar.brand} · {selectedCar.year}
                          </span>
                          <span className="block truncate text-[14px] font-black text-[#0A0A0A]">
                            {selectedCar.name}
                          </span>
                          <span className="block truncate text-[11.5px] font-semibold text-[#756A61]">
                            {selectedCar.transmission} · {selectedCar.seats}{' '}
                            {isArabic ? 'مقاعد' : 'seats'}
                          </span>
                        </div>
                      </div>

                      {/* Trip Meta */}
                      <div className="mt-3.5 space-y-1.5 rounded-xl border border-[#0A0A0A]/10 bg-white/75 px-3.5 py-2.5 text-[12px]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-bold text-[#756A61]">
                            <MapPin className="h-3.5 w-3.5 text-[#B4561C]" />
                            {isArabic ? 'المقر' : 'HQ'}
                          </span>
                          <span className="font-extrabold text-[#0A0A0A]">
                            {isArabic ? 'الرياض' : 'Riyadh'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-bold text-[#756A61]">
                            <Calendar className="h-3.5 w-3.5 text-[#B4561C]" />
                            {isArabic ? 'الفترة' : 'Dates'}
                          </span>
                          <span dir="ltr" className="font-bold tabular-nums text-[#0A0A0A]">
                            {pickupDate} → {returnDate}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-bold text-[#756A61]">
                            <Fuel className="h-3.5 w-3.5 text-[#B4561C]" />
                            {isArabic ? 'وقت الاستلام' : 'Pickup Time'}
                          </span>
                          <span dir="ltr" className="font-bold tabular-nums text-[#0A0A0A]">
                            {pickupTime}
                          </span>
                        </div>
                      </div>

                      {/* Itemized Breakdown */}
                      <dl className="mt-4 space-y-2.5 text-[13px]">
                        <div className="flex items-start justify-between gap-2">
                          <dt className="text-[#4A433D]">
                            {t.summary.baseRental}
                            <span className="block text-[11px] font-bold text-[#A84E17]">
                              {t.summary.tierBreakdown(pricing.months, pricing.weeks, pricing.days)}
                            </span>
                          </dt>
                          <dd dir="ltr" className="font-extrabold tabular-nums text-[#0A0A0A]">
                            {formatPrice(pricing.originalBase)} {t.currencyLabel}
                          </dd>
                        </div>

                        {activeOffer && pricing.discountAmount > 0 && (
                          <div className="flex items-center justify-between gap-2 text-[#B91C1C]">
                            <dt className="font-bold">
                              {t.summary.discountLabel(activeOffer.discountPercent)}
                            </dt>
                            <dd dir="ltr" className="font-black tabular-nums">
                              -{formatPrice(pricing.discountAmount)} {t.currencyLabel}
                            </dd>
                          </div>
                        )}

                        {selectedAddonsDetailed.length > 0 && (
                          <div className="flex items-center justify-between gap-2">
                            <dt className="text-[#4A433D]">
                              {t.summary.addonsLabel} ({selectedAddonsDetailed.length})
                            </dt>
                            <dd dir="ltr" className="font-extrabold tabular-nums text-[#0A0A0A]">
                              {formatPrice(pricing.addons)} {t.currencyLabel}
                            </dd>
                          </div>
                        )}

                        <div className="flex items-center justify-between gap-2 border-t border-[#0A0A0A]/12 pt-2.5">
                          <dt className="text-[#4A433D]">{t.summary.subtotalLabel}</dt>
                          <dd dir="ltr" className="font-extrabold tabular-nums text-[#0A0A0A]">
                            {formatPrice(pricing.subtotal)} {t.currencyLabel}
                          </dd>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-[#4A433D]">{t.summary.vatLabel}</dt>
                          <dd dir="ltr" className="font-extrabold tabular-nums text-[#0A0A0A]">
                            {formatPrice(pricing.vat)} {t.currencyLabel}
                          </dd>
                        </div>

                        <div className="flex items-baseline justify-between gap-2 border-t-2 border-[#0A0A0A]/18 pt-3">
                          <dt className="text-[14.5px] font-black text-[#0A0A0A]">
                            {t.summary.totalLabel}
                          </dt>
                          <dd dir="ltr" className="text-[22px] font-black tabular-nums text-[#A84E17]">
                            {formatPrice(pricing.total)} {t.currencyLabel}
                          </dd>
                        </div>
                      </dl>
                    </>
                  )}

                  {/* Context-Aware Primary Action Buttons */}
                  <div className="mt-5 space-y-2.5">
                    {step === 1 && (
                      <button
                        type="button"
                        onClick={handleContinueToStep2}
                        className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A]/85 px-5 py-3 text-[14.5px] font-black text-[#0A0A0A] transition-transform hover:brightness-[1.03] active:scale-[0.985]"
                        style={COPPER_CTA_STYLE}
                      >
                        <span>{t.step1.nextCta}</span>
                        <NextArrow className="h-4 w-4 shrink-0" strokeWidth={2.6} />
                      </button>
                    )}

                    {step === 2 && (
                      <>
                        <button
                          type="submit"
                          form="booking-details-form"
                          className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A]/85 px-5 py-3 text-[14.5px] font-black text-[#0A0A0A] transition-transform hover:brightness-[1.03] active:scale-[0.985]"
                          style={COPPER_CTA_STYLE}
                        >
                          <span>{t.step2.submitCta}</span>
                          <NextArrow className="h-4 w-4 shrink-0" strokeWidth={2.6} />
                        </button>
                        <button
                          type="button"
                          onClick={() => goToStep(1)}
                          className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#0A0A0A]/25 bg-white px-4 text-[13px] font-extrabold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
                        >
                          <PrevArrow className="h-4 w-4 shrink-0" />
                          <span>{t.step2.backCta}</span>
                        </button>
                      </>
                    )}

                    {step === 3 && (
                      <p className="rounded-xl border border-[#C86A2B]/35 bg-white px-3.5 py-2.5 text-center text-[12px] font-bold text-[#4A433D]">
                        {isArabic
                          ? 'اضغط زر مصرف الراجحي في لوحة الدفع لإصدار الرقم المرجعي فوراً.'
                          : 'Click the alrajhi bank button to generate your reference number.'}
                      </p>
                    )}
                  </div>

                  <p className="mt-3.5 text-center text-[11px] leading-relaxed font-semibold text-[#756A61]">
                    {t.summary.previewNote}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        ) : (
          /* ============== STEP 4: DIGITAL RESERVATION RECEIPT ============== */
          selectedCar && (
            <div className="mx-auto mt-8 max-w-[760px]">
              <div className="overflow-hidden rounded-3xl border-2 border-[#0A0A0A]/16 bg-white">
                <div
                  className="h-2 w-full"
                  style={{ background: 'linear-gradient(90deg, #C86A2B 0%, #F3A86E 50%, #C86A2B 100%)' }}
                  aria-hidden="true"
                />

                <div className="p-5 sm:p-8 lg:p-10">
                  <div className="flex flex-col items-center text-center">
                    <span
                      className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#0A0A0A]/80 text-[#0A0A0A]"
                      style={COPPER_CTA_STYLE}
                    >
                      <CheckCircle2 className="h-8 w-8" strokeWidth={2.5} />
                    </span>

                    <h2 className="mt-4 text-[clamp(1.4rem,3vw,2rem)] font-black text-[#0A0A0A]">
                      {t.receipt.title}
                    </h2>
                    <p className="mt-1.5 max-w-lg text-[14px] leading-relaxed text-[#4A433D]">
                      {t.receipt.subtitle}
                    </p>

                    {/* Reference Badge */}
                    <div className="mt-5 inline-flex flex-col items-center rounded-2xl border-2 border-[#C86A2B]/45 bg-[#FAF7F2] px-6 py-3">
                      <span className="text-[11px] font-extrabold text-[#A84E17]">
                        {t.receipt.refLabel}
                      </span>
                      <span dir="ltr" className="mt-0.5 text-[24px] font-black tracking-wide tabular-nums text-[#0A0A0A]">
                        {bookingRef}
                      </span>
                    </div>
                  </div>

                  {/* Ticket Perforated Divider */}
                  <div className="my-7 border-t-2 border-dashed border-[#0A0A0A]/18" aria-hidden="true" />

                  {/* Vehicle Preview Row */}
                  <div className="flex flex-col items-center gap-4 rounded-2xl border-2 border-[#0A0A0A]/10 bg-[#FAF7F2] p-4 sm:flex-row">
                    <img
                      src={selectedCar.image}
                      alt={selectedCar.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-24 w-full shrink-0 rounded-xl bg-white object-cover sm:w-40"
                    />
                    <div className="min-w-0 flex-1 text-center sm:text-start">
                      <span className="block text-[11.5px] font-extrabold text-[#A84E17]">
                        {selectedCar.brand} · {selectedCar.categoryLabel} · {selectedCar.year}
                      </span>
                      <h3 className="mt-0.5 text-[18px] font-black text-[#0A0A0A]">
                        {selectedCar.name}
                      </h3>
                      <p className="mt-0.5 text-[12.5px] font-semibold text-[#756A61]">
                        {selectedCar.trim}
                      </p>
                    </div>
                  </div>

                  {/* Receipt Details */}
                  <dl className="mt-5 space-y-3 text-[13.5px]">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0A0A0A]/10 pb-2.5">
                      <dt className="font-bold text-[#756A61]">{t.receipt.locationLabel}</dt>
                      <dd className="font-black text-[#0A0A0A]">{t.locationValue}</dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0A0A0A]/10 pb-2.5">
                      <dt className="font-bold text-[#756A61]">{t.receipt.scheduleLabel}</dt>
                      <dd dir="ltr" className="font-bold tabular-nums text-[#0A0A0A]">
                        {pickupDate} → {returnDate} · {pickupTime}
                      </dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0A0A0A]/10 pb-2.5">
                      <dt className="font-bold text-[#756A61]">{t.receipt.customerLabel}</dt>
                      <dd className="font-black text-[#0A0A0A]">
                        {customerName} · <span dir="ltr">{customerPhone}</span>
                      </dd>
                    </div>
                    {activeOffer && (
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0A0A0A]/10 pb-2.5 text-[#B91C1C]">
                        <dt className="font-bold">{t.receipt.offerLabel}</dt>
                        <dd className="font-black">
                          {activeOffer.title} (-{activeOffer.discountPercent}%)
                        </dd>
                      </div>
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0A0A0A]/10 pb-2.5">
                      <dt className="font-bold text-[#756A61]">{t.receipt.addonsLabel}</dt>
                      <dd className="font-bold text-[#0A0A0A]">
                        {selectedAddonsDetailed.length > 0
                          ? selectedAddonsDetailed.map((a) => a.title).join('، ')
                          : t.receipt.noAddons}
                      </dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0A0A0A]/10 pb-2.5">
                      <dt className="font-bold text-[#756A61]">{t.receipt.paymentMethodLabel}</dt>
                      <dd className="font-black text-[#002D72]">{t.payment.methodName}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 pt-2">
                      <dt className="text-[15.5px] font-black text-[#0A0A0A]">
                        {t.summary.totalLabel}
                      </dt>
                      <dd dir="ltr" className="text-[26px] font-black tabular-nums text-[#A84E17]">
                        {formatPrice(pricing.total)} {t.currencyLabel}
                      </dd>
                    </div>
                  </dl>

                  {/* Action Buttons */}
                  <div className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-white px-4 text-[13.5px] font-extrabold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white"
                    >
                      <Copy className="h-4 w-4 shrink-0" />
                      <span>{t.receipt.copyCta}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleStartFresh}
                      className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl border-2 border-[#0A0A0A]/22 bg-[#FAF7F2] px-4 text-[13.5px] font-extrabold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
                    >
                      {t.receipt.newBookingCta}
                    </button>

                    <button
                      type="button"
                      onClick={onNavigateHome}
                      className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl border-2 border-[#0A0A0A]/85 px-4 text-[13.5px] font-black text-[#0A0A0A] transition-transform hover:brightness-[1.03] active:scale-[0.985]"
                      style={COPPER_CTA_STYLE}
                    >
                      {t.receipt.homeCta}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </div>

      {/* Filters Modal (reuses established Al-Montalaq First white-and-copper filter dialog) */}
      <FleetFiltersModal
        isOpen={isFiltersOpen}
        lang={lang}
        cars={fleet.cars}
        categories={fleet.categories}
        value={filters}
        onApply={(next) => {
          setFilters(next);
          setSelectedCarId('');
        }}
        onClose={() => setIsFiltersOpen(false)}
      />
    </section>
  );
}

export default BookingPage;

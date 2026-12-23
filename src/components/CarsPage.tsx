import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  CarFront,
  Check,
  CheckCircle2,
  Fuel,
  Gauge,
  GitCompareArrows,
  Info,
  MapPin,
  Maximize2,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  X,
} from 'lucide-react';
import {
  CARS_CONTENT,
  type CarCategory,
  type CarItem,
  type CarsLang,
  type CarSortKey,
  type RentalPlan,
} from '../data/carsContent';
import {
  countActiveFleetFilters,
  DEFAULT_FLEET_FILTERS,
  filterAndSortCars,
  FleetFiltersModal,
  type FleetFilterState,
} from './FleetFiltersModal';

export interface CarsPageProps {
  lang: CarsLang;
  onActionNotice: (message: string) => void;
  onNavigateContact: () => void;
}

const COPPER_BUTTON_STYLE = {
  background: 'linear-gradient(135deg, #F3A86E 0%, #E38A4B 52%, #C86A2B 100%)',
} as const;

function formatLocalIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDaysIso(baseDate: string, days: number): string {
  const d = new Date(`${baseDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return baseDate;
  d.setDate(d.getDate() + days);
  return formatLocalIsoDate(d);
}

function getTodayIso(): string {
  return formatLocalIsoDate(new Date());
}

function diffDays(startIso: string, endIso: string): number {
  const start = new Date(`${startIso}T00:00:00`);
  const end = new Date(`${endIso}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  return Math.round((end.getTime() - start.getTime()) / 86_400_000);
}

function formatPrice(value: number): string {
  return value.toLocaleString('en-US');
}

function computePlanTotal(car: CarItem, plan: RentalPlan, units: number): number {
  if (plan === 'weekly') return car.weeklyPrice * units;
  if (plan === 'monthly') return car.monthlyPrice * units;
  return car.dailyPrice * units;
}

function computeSmartDateTotal(car: CarItem, totalDays: number): number {
  if (totalDays <= 0) return car.dailyPrice;
  const months = Math.floor(totalDays / 30);
  const remAfterMonths = totalDays % 30;
  const weeks = Math.floor(remAfterMonths / 7);
  const days = remAfterMonths % 7;
  return months * car.monthlyPrice + weeks * car.weeklyPrice + days * car.dailyPrice;
}

export function CarsPage({ lang, onActionNotice, onNavigateContact }: CarsPageProps) {
  const t = CARS_CONTENT[lang];
  const isArabic = lang === 'ar';
  const DirectionalArrow = isArabic ? ArrowLeft : ArrowRight;

  // Filters & search
  const [filters, setFilters] = useState<FleetFilterState>(DEFAULT_FLEET_FILTERS);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Vehicle image fallback states
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  // Details modal state
  const [selectedCarId, setSelectedCarId] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<RentalPlan>('daily');
  const [planUnits, setPlanUnits] = useState(3);

  // Quick booking summary inside modal (Riyadh single location — zero branches)
  const [modalMode, setModalMode] = useState<'details' | 'booking' | 'confirmed'>('details');
  const [pickupDate, setPickupDate] = useState<string>(() => getTodayIso());
  const [returnDate, setReturnDate] = useState<string>(() => addDaysIso(getTodayIso(), 3));
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingRef, setBookingRef] = useState<string>('');

  // Comparison state
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const selectedCar = useMemo(
    () => (selectedCarId ? t.cars.find((c) => c.id === selectedCarId) ?? null : null),
    [selectedCarId, t.cars]
  );

  const comparedCars = useMemo(
    () => compareIds.map((id) => t.cars.find((c) => c.id === id)).filter((c): c is CarItem => Boolean(c)),
    [compareIds, t.cars]
  );

  const gallery = selectedCar?.gallery ?? [];
  const activePhoto = gallery[activeImageIndex] ?? gallery[0] ?? null;

  const filteredCars = useMemo(
    () => filterAndSortCars(t.cars, filters, searchQuery),
    [t.cars, filters, searchQuery]
  );

  const availableCount = useMemo(
    () => t.cars.filter((c) => c.available).length,
    [t.cars]
  );

  const activeFilterCount = countActiveFleetFilters(filters);

  function getCategoryCount(catId: CarCategory): number {
    if (catId === 'all') return t.cars.length;
    return t.cars.filter((c) => c.category === catId).length;
  }

  // Body scroll lock & keyboard handlers
  useEffect(() => {
    const anyModalOpen = Boolean(selectedCar || isCompareOpen || isFiltersOpen);
    if (!anyModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isZoomOpen) {
          setIsZoomOpen(false);
        } else if (isCompareOpen) {
          setIsCompareOpen(false);
        } else if (isFiltersOpen) {
          setIsFiltersOpen(false);
        } else if (modalMode === 'booking') {
          setModalMode('details');
        } else {
          setSelectedCarId(null);
        }
      } else if (selectedCar && modalMode === 'details' && !isZoomOpen && gallery.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveImageIndex((idx) =>
            isArabic
              ? (idx - 1 + gallery.length) % gallery.length
              : (idx + 1) % gallery.length
          );
        } else if (e.key === 'ArrowLeft') {
          setActiveImageIndex((idx) =>
            isArabic
              ? (idx + 1) % gallery.length
              : (idx - 1 + gallery.length) % gallery.length
          );
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCar, isCompareOpen, isFiltersOpen, isZoomOpen, modalMode, gallery.length, isArabic]);

  function openCarModal(car: CarItem, mode: 'details' | 'booking' = 'details') {
    setSelectedCarId(car.id);
    setActiveImageIndex(0);
    setIsZoomOpen(false);
    setSelectedPlan('daily');
    setPlanUnits(3);
    setModalMode(mode);
    setBookingError(null);
    const today = getTodayIso();
    setPickupDate(today);
    setReturnDate(addDaysIso(today, 3));
  }

  function closeCarModal() {
    setIsZoomOpen(false);
    setSelectedCarId(null);
    setModalMode('details');
    setBookingError(null);
  }

  function toggleCompare(carId: string) {
    setCompareIds((prev) => {
      if (prev.includes(carId)) {
        return prev.filter((id) => id !== carId);
      }
      if (prev.length >= 3) {
        onActionNotice(t.controls.compareMaxNotice);
        return prev;
      }
      return [...prev, carId];
    });
  }

  function handlePlanSelect(plan: RentalPlan) {
    setSelectedPlan(plan);
    setPlanUnits(plan === 'daily' ? 3 : 1);
  }

  function resetFilters() {
    setFilters(DEFAULT_FLEET_FILTERS);
    setSearchQuery('');
  }

  const bookingDays = diffDays(pickupDate, returnDate);
  const bookingEstimate = selectedCar ? computeSmartDateTotal(selectedCar, bookingDays) : 0;

  function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedCar) return;
    setBookingError(null);

    if (!customerName.trim() || !customerPhone.trim()) {
      setBookingError(t.booking.validationError);
      return;
    }
    if (bookingDays <= 0) {
      setBookingError(t.booking.dateError);
      return;
    }

    const codeSuffix = String((selectedCar.dailyPrice * 7 + bookingDays * 13) % 9000 + 1000);
    setBookingRef(`MTQ-${codeSuffix}`);
    setModalMode('confirmed');
  }

  const hasActiveFilters = activeFilterCount > 0 || searchQuery.trim().length > 0;
  const pickupLocationLabel = isArabic
    ? 'مقر المنطلق الأول · الرياض'
    : 'Al-Montalaq First HQ · Riyadh';

  return (
    <div
      id="cars-page"
      dir={t.dir}
      className="relative w-full overflow-x-clip bg-white text-[#0A0A0A]"
      style={{
        fontFamily: isArabic
          ? '"Cairo", system-ui, -apple-system, sans-serif'
          : '"Inter", system-ui, -apple-system, sans-serif',
      }}
    >
      {/* 1. DIGITAL SHOWROOM HEADER — Start-aligned, crisp & distinct from OffersPage */}
      <section className="relative overflow-hidden px-4 pt-9 pb-8 sm:px-6 sm:pt-12 sm:pb-10 lg:px-8 lg:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[280px] opacity-80"
          style={{
            background:
              'radial-gradient(ellipse 58% 52% at 22% 0%, rgba(227,138,75,0.13) 0%, rgba(255,255,255,0) 74%)',
          }}
        />

        <div className="relative mx-auto max-w-[1240px]">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 h-[2px] w-12 rounded-full bg-[#C86A2B]" aria-hidden="true" />
              <p className="text-[12px] font-bold tracking-[0.04em] text-[#A84E17] sm:text-[13px]">
                {t.header.kicker}
              </p>
              <h1
                className="mt-2.5 font-extrabold leading-[1.28] tracking-[-0.015em] text-[#0A0A0A]"
                style={{ fontSize: 'clamp(1.85rem, 4.2vw, 3.15rem)' }}
              >
                {t.header.title}
              </h1>
              <p className="mt-3 max-w-[54ch] text-[14.5px] leading-[1.85] text-[#4A433D] sm:text-[15.5px]">
                {t.header.subtitle}
              </p>
            </div>

            {/* Quiet inline fleet summary line — zero boxy cards */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-s-2 border-[#C86A2B] ps-4 text-[13px] font-bold text-[#4A433D]">
              <span className="tabular-nums text-[#0A0A0A]">
                {String(t.cars.length).padStart(2, '0')}{' '}
                <span className="font-semibold text-[#756A61]">
                  {isArabic ? 'سيارة بالأسطول' : 'vehicles'}
                </span>
              </span>
              <span aria-hidden="true" className="text-[#0A0A0A]/25">
                •
              </span>
              <span className="tabular-nums text-[#15803D]">
                {String(availableCount).padStart(2, '0')}{' '}
                <span className="font-semibold text-[#756A61]">
                  {isArabic ? 'متاحة فوراً' : 'available now'}
                </span>
              </span>
              <span aria-hidden="true" className="text-[#0A0A0A]/25">
                •
              </span>
              <span className="inline-flex items-center gap-1 text-[#A84E17]">
                <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
                {isArabic ? 'استلام بالرياض' : 'Riyadh pickup'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. UNIFIED SHOWROOM COMMAND TOOLBAR + FLEET CATALOG */}
      <section
        id="cars-catalog-section"
        className="px-4 pb-12 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16"
      >
        <div className="mx-auto max-w-[1240px] border-t-2 border-[#0A0A0A]/20 pt-7 sm:pt-9">
          {/* Command Toolbar: Search + Quick Sort + Available Toggle + Filters Button + Inset Categories */}
          <div className="rounded-2xl border-2 border-[#0A0A0A]/14 bg-[#FAF7F2]/60 p-4 sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              {/* Search Input */}
              <div className="relative flex-1 lg:max-w-[420px]">
                <Search
                  className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#756A61]"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.controls.searchPlaceholder}
                  aria-label={t.controls.searchAria}
                  className="h-[46px] w-full rounded-xl border-2 border-[#0A0A0A]/18 bg-white ps-10 pe-9 text-[13.5px] font-semibold text-[#0A0A0A] placeholder:text-[#756A61]/75 focus:border-[#C86A2B] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t.controls.clearSearchAria}
                    className="absolute top-1/2 end-2.5 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#756A61] transition-colors hover:bg-[#0A0A0A]/8 hover:text-[#0A0A0A]"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </button>
                )}
              </div>

              {/* Right/End Controls: Quick Sort + Available Only + Prominent Copper Filters Button */}
              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  aria-label={t.controls.sortLabel}
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      sortBy: e.target.value as CarSortKey,
                    }))
                  }
                  className="h-[46px] flex-1 cursor-pointer rounded-xl border-2 border-[#0A0A0A]/20 bg-white px-3.5 text-[13px] font-bold text-[#0A0A0A] focus:border-[#C86A2B] focus:outline-none sm:flex-none sm:min-w-[165px]"
                >
                  {t.controls.sortOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  aria-pressed={filters.availableOnly}
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, availableOnly: !prev.availableOnly }))
                  }
                  className={`inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-2 px-3.5 text-[13px] font-bold transition-colors ${
                    filters.availableOnly
                      ? 'border-[#15803D] bg-[#15803D]/10 text-[#15803D]'
                      : 'border-[#0A0A0A]/20 bg-white text-[#4A433D] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                  <span>{t.controls.availableOnly}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsFiltersOpen(true)}
                  className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-[#0A0A0A]/85 px-5 text-[13.5px] font-extrabold text-[#0A0A0A] transition-transform duration-150 hover:brightness-95 active:scale-[0.985] sm:flex-none"
                  style={COPPER_BUTTON_STYLE}
                >
                  <SlidersHorizontal className="h-4 w-4 shrink-0" strokeWidth={2.4} />
                  <span>{isArabic ? 'كل الفلاتر' : 'All Filters'}</span>
                  {activeFilterCount > 0 && (
                    <span
                      dir="ltr"
                      className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-md border border-[#0A0A0A]/40 bg-white px-1.5 text-[11px] font-extrabold tabular-nums text-[#0A0A0A]"
                    >
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Inset Quick Category Strip with sculpted floating copper scrollbar */}
            <div className="mt-4 border-t-2 border-[#0A0A0A]/10 pt-3.5">
              <div className="montalaq-offers-hscroll overflow-x-auto px-1 pb-2.5">
                <div
                  role="tablist"
                  aria-label={isArabic ? 'فئات الأسطول' : 'Fleet categories'}
                  className="flex w-max min-w-full flex-nowrap items-center justify-start gap-2 sm:justify-center lg:justify-start"
                >
                  {t.categories.map((cat) => {
                    const isActive = filters.category === cat.id;
                    const count = getCategoryCount(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setFilters((prev) => ({ ...prev, category: cat.id }))}
                        className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border-2 px-4 py-1.5 text-[13px] font-bold transition-all duration-150 ${
                          isActive
                            ? 'border-[#0A0A0A] bg-white text-[#A84E17] shadow-xs'
                            : 'border-[#0A0A0A]/14 bg-white/75 text-[#4A433D] hover:border-[#0A0A0A]/45 hover:bg-white hover:text-[#0A0A0A]'
                        }`}
                      >
                        <span>{cat.label}</span>
                        <span
                          dir="ltr"
                          className={`text-[11px] font-extrabold tabular-nums ${
                            isActive ? 'text-[#0A0A0A]' : 'text-[#756A61]'
                          }`}
                        >
                          {String(count).padStart(2, '0')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Results & Active Reset Row */}
            <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
              <span className="font-bold tabular-nums text-[#756A61]">
                {t.controls.resultsCount(filteredCars.length)}
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="cursor-pointer font-extrabold text-[#DC2626] underline-offset-2 hover:underline"
                >
                  {t.controls.resetAll}
                </button>
              )}
            </div>
          </div>

          {/* 3. FLEET GRID (1 / 2 / 3 Columns) — Pure white architectural cards, ZERO black cards */}
          {filteredCars.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {filteredCars.map((car) => {
                const isCompared = compareIds.includes(car.id);
                const hasImgError = imgErrors[car.id];
                return (
                  <article
                    key={car.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#0A0A0A]/14 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C86A2B]"
                  >
                    {/* Pure unobstructed studio photo */}
                    <button
                      type="button"
                      onClick={() => openCarModal(car, 'details')}
                      aria-label={`${car.name} — ${t.card.detailsCta}`}
                      className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#F5F1EC] text-start focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C86A2B]"
                    >
                      {!hasImgError ? (
                        <img
                          src={car.image}
                          alt={car.imageAlt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImgErrors((prev) => ({ ...prev, [car.id]: true }))
                          }
                          className={`h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.035] ${
                            car.available ? '' : 'opacity-80 grayscale-[18%]'
                          }`}
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F5F1EC] p-6 text-[#0A0A0A]">
                          <CarFront className="h-11 w-11 text-[#756A61]" strokeWidth={1.6} />
                          <span className="text-[13px] font-bold">{car.name}</span>
                        </div>
                      )}
                    </button>

                    {/* Open Editorial Card Body */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div className="min-w-0">
                        {/* Meta row: Brand · Year · Availability */}
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-bold">
                          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                            <span className="text-[#A84E17]">{car.categoryLabel}</span>
                            <span aria-hidden="true" className="text-[#0A0A0A]/25">
                              ·
                            </span>
                            <span className="text-[#0A0A0A]">{car.brand}</span>
                            <span aria-hidden="true" className="text-[#0A0A0A]/25">
                              ·
                            </span>
                            <span dir="ltr" className="tabular-nums text-[#756A61]">
                              {car.year}
                            </span>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 text-[11.5px] font-bold ${
                              car.available ? 'text-[#15803D]' : 'text-[#756A61]'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`h-2 w-2 rounded-full ${
                                car.available ? 'bg-[#16A34A]' : 'bg-[#9CA3AF]'
                              }`}
                            />
                            <span>
                              {car.available ? t.card.availableLabel : t.card.unavailableLabel}
                            </span>
                          </span>
                        </div>

                        <h2 className="mt-2 text-[19px] font-extrabold leading-snug text-[#0A0A0A]">
                          {car.name}
                        </h2>
                        <p className="mt-0.5 text-[12.5px] font-medium text-[#756A61]">
                          {car.trim} · {car.color}
                        </p>

                        {/* Crisp 4-column hairline spec matrix */}
                        <div className="mt-4 grid grid-cols-4 gap-1 border-t-2 border-b-2 border-[#0A0A0A]/10 py-2.5 text-center text-[11px] font-bold text-[#4A433D]">
                          <div className="flex flex-col items-center gap-1 px-0.5">
                            <Gauge className="h-3.5 w-3.5 text-[#A84E17]" strokeWidth={2.2} />
                            <span className="truncate max-w-full">{car.transmission}</span>
                          </div>
                          <div className="flex flex-col items-center gap-1 border-s border-[#0A0A0A]/10 px-0.5">
                            <Users className="h-3.5 w-3.5 text-[#0A0A0A]" strokeWidth={2.1} />
                            <span className="truncate max-w-full">{car.seats} {isArabic ? 'ركاب' : 'seats'}</span>
                          </div>
                          <div className="flex flex-col items-center gap-1 border-s border-[#0A0A0A]/10 px-0.5">
                            <Briefcase className="h-3.5 w-3.5 text-[#0A0A0A]" strokeWidth={2.1} />
                            <span className="truncate max-w-full">{car.bags} {isArabic ? 'حقائب' : 'bags'}</span>
                          </div>
                          <div className="flex flex-col items-center gap-1 border-s border-[#0A0A0A]/10 px-0.5">
                            <Fuel className="h-3.5 w-3.5 text-[#A84E17]" strokeWidth={2.2} />
                            <span className="truncate max-w-full">{car.fuel}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4">
                        {/* Open pricing + compare toggle row */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="flex items-baseline gap-1">
                              <span
                                dir="ltr"
                                className="text-[24px] font-extrabold leading-none tabular-nums text-[#0A0A0A]"
                              >
                                {formatPrice(car.dailyPrice)}
                              </span>
                              <span className="text-[12px] font-bold text-[#4A433D]">
                                {t.currencyLabel} {t.card.perDay}
                              </span>
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#756A61]">
                              <span dir="ltr" className="tabular-nums">
                                {formatPrice(car.weeklyPrice)} {t.currencyLabel} {t.card.perWeek}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span dir="ltr" className="tabular-nums">
                                {formatPrice(car.monthlyPrice)} {t.currencyLabel} {t.card.perMonth}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            aria-pressed={isCompared}
                            onClick={() => toggleCompare(car.id)}
                            className={`inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border-2 px-2.5 text-[11.5px] font-bold transition-colors ${
                              isCompared
                                ? 'border-[#C86A2B] bg-[#E38A4B]/14 text-[#A84E17]'
                                : 'border-[#0A0A0A]/16 bg-white text-[#4A433D] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                            }`}
                          >
                            {isCompared ? (
                              <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.8} />
                            ) : (
                              <GitCompareArrows className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
                            )}
                            <span>
                              {isCompared ? t.controls.compareSelected : t.controls.compareToggle}
                            </span>
                          </button>
                        </div>

                        {/* Dual Action Buttons */}
                        <div className="mt-4 flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => openCarModal(car, 'details')}
                            className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-xl border-2 border-[#0A0A0A] bg-white px-4 py-2 text-[13.5px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-white active:scale-[0.985] sm:whitespace-nowrap"
                          >
                            {t.card.detailsCta}
                          </button>

                          {car.available ? (
                            <button
                              type="button"
                              onClick={() => openCarModal(car, 'booking')}
                              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#0A0A0A]/85 px-4 py-2 text-[13.5px] font-extrabold text-[#0A0A0A] transition-transform duration-150 hover:brightness-95 active:scale-[0.985] sm:whitespace-nowrap"
                              style={COPPER_BUTTON_STYLE}
                            >
                              <span>{t.card.bookCta}</span>
                              <DirectionalArrow className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={onNavigateContact}
                              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-xl border-2 border-[#0A0A0A]/25 bg-[#FAF7F2] px-4 py-2 text-[13.5px] font-bold text-[#4A433D] transition-colors duration-150 hover:border-[#0A0A0A] hover:text-[#0A0A0A] active:scale-[0.985] sm:whitespace-nowrap"
                            >
                              {t.card.notifyCta}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border-2 border-[#0A0A0A]/14 bg-white p-8 text-center sm:p-12">
              <CarFront className="h-10 w-10 text-[#756A61]/60" strokeWidth={1.6} />
              <p className="mt-3 text-[17px] font-extrabold text-[#0A0A0A]">{t.controls.emptyTitle}</p>
              <p className="mt-1.5 max-w-md text-[14px] text-[#4A433D]">
                {t.controls.emptySubtitle}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border-2 border-[#0A0A0A] bg-white px-5 py-2 text-[14px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white"
                >
                  {t.controls.resetAll}
                </button>
              )}
            </div>
          )}

          {/* Quiet Riyadh confirmation line */}
          <p className="mt-8 flex items-start gap-2 border-t-2 border-[#0A0A0A]/10 pt-4 text-[12px] font-medium text-[#756A61] sm:items-center sm:text-[12.5px]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B4561C] sm:mt-0" strokeWidth={2.2} />
            <span>{t.header.previewNote}</span>
          </p>
        </div>
      </section>

      {/* Extra breathing room when floating comparison bar is visible */}
      {compareIds.length > 0 && <div className="h-20 bg-white sm:h-24" aria-hidden="true" />}

      {/* 4. FLOATING COMPARISON BAR — Pure white frosted bar above BottomNavbar */}
      {compareIds.length > 0 && !selectedCar && !isCompareOpen && (
        <div className="fixed inset-x-0 bottom-[78px] z-40 px-4 sm:bottom-[88px] lg:bottom-[98px]">
          <div className="mx-auto flex max-w-[680px] flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#0A0A0A]/25 bg-white/95 px-4 py-3 shadow-[0_18px_40px_-14px_rgba(10,10,10,0.28)] backdrop-blur-md">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex -space-x-2 rtl:space-x-reverse">
                {comparedCars.map((c) => (
                  <img
                    key={c.id}
                    src={c.image}
                    alt={c.name}
                    className="h-9 w-12 rounded-lg border-2 border-white bg-[#F5F1EC] object-cover shadow-xs"
                  />
                ))}
              </div>
              <span className="truncate text-[13px] font-extrabold text-[#0A0A0A]">
                {t.compare.barTitle(compareIds.length)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="inline-flex h-[40px] cursor-pointer items-center justify-center rounded-xl border-2 border-[#0A0A0A]/20 bg-white px-3 text-[12.5px] font-bold text-[#4A433D] transition-colors hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
              >
                {t.compare.clearBtn}
              </button>
              <button
                type="button"
                onClick={() => setIsCompareOpen(true)}
                className="inline-flex h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#0A0A0A]/85 px-4 text-[13px] font-extrabold text-[#0A0A0A] transition-transform hover:brightness-95"
                style={COPPER_BUTTON_STYLE}
              >
                <GitCompareArrows className="h-4 w-4 shrink-0" strokeWidth={2.4} />
                <span>{t.compare.openBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. VEHICLE DETAILS, CALCULATOR & QUICK BOOKING MODAL — ZERO black cards, ZERO photo arrows */}
      {selectedCar && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="car-details-heading"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0A0A0A]/55 p-3 backdrop-blur-sm sm:p-5 lg:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCarModal();
          }}
        >
          <div className="flex max-h-[92dvh] w-full max-w-[940px] flex-col overflow-hidden rounded-[24px] border-2 border-[#0A0A0A]/18 bg-white shadow-[0_32px_72px_-20px_rgba(10,10,10,0.45)]">
            {/* Fixed Top Bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b-2 border-[#0A0A0A]/12 bg-white px-4 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={() => {
                  if (modalMode === 'booking') {
                    setModalMode('details');
                  } else {
                    closeCarModal();
                  }
                }}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-white px-4 py-1.5 text-[14px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white active:scale-[0.98]"
              >
                {isArabic ? (
                  <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.4} />
                ) : (
                  <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2.4} />
                )}
                <span>{modalMode === 'booking' ? t.booking.cancelCta : t.details.backLabel}</span>
              </button>

              {modalMode === 'details' && (
                <button
                  type="button"
                  aria-pressed={compareIds.includes(selectedCar.id)}
                  onClick={() => toggleCompare(selectedCar.id)}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border-2 px-3.5 py-1.5 text-[13px] font-bold transition-colors ${
                    compareIds.includes(selectedCar.id)
                      ? 'border-[#C86A2B] bg-[#E38A4B]/16 text-[#A84E17]'
                      : 'border-[#0A0A0A]/20 bg-white text-[#0A0A0A] hover:border-[#0A0A0A]'
                  }`}
                >
                  {compareIds.includes(selectedCar.id) ? (
                    <Check className="h-4 w-4 shrink-0" strokeWidth={2.6} />
                  ) : (
                    <GitCompareArrows className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                  )}
                  <span className="hidden sm:inline">
                    {compareIds.includes(selectedCar.id)
                      ? t.details.comparedCta
                      : t.details.compareCta}
                  </span>
                </button>
              )}
            </div>

            {/* Inner Scrollable Area with sculpted floating copper scrollbar */}
            <div className="px-1 sm:px-2 flex-1 min-h-0 flex flex-col">
              <div className="montalaq-modal-vscroll flex-1 overflow-y-auto px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
                {modalMode === 'details' && (
                  <>
                    {/* Header First */}
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-bold">
                          <span className="text-[#A84E17]">{selectedCar.categoryLabel}</span>
                          <span aria-hidden="true" className="text-[#0A0A0A]/25">
                            ·
                          </span>
                          <span className="text-[#0A0A0A]">{selectedCar.brand}</span>
                          <span aria-hidden="true" className="text-[#0A0A0A]/25">
                            ·
                          </span>
                          <span dir="ltr" className="tabular-nums text-[#756A61]">
                            {selectedCar.year}
                          </span>
                        </div>
                        <h2
                          id="car-details-heading"
                          className="mt-1.5 text-[24px] font-extrabold leading-tight text-[#0A0A0A] sm:text-[30px]"
                        >
                          {selectedCar.name}
                        </h2>
                        <p className="mt-1 text-[13.5px] font-semibold text-[#756A61]">
                          {selectedCar.trim} · {selectedCar.color}
                        </p>
                      </div>

                      <span
                        className={`inline-flex w-fit items-center gap-1.5 text-[12.5px] font-bold ${
                          selectedCar.available ? 'text-[#15803D]' : 'text-[#756A61]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-2.5 w-2.5 rounded-full ${
                            selectedCar.available ? 'bg-[#16A34A]' : 'bg-[#9CA3AF]'
                          }`}
                        />
                        {selectedCar.available
                          ? t.card.availableLabel
                          : t.card.unavailableLabel}
                      </span>
                    </div>

                    {/* Pure Unobstructed Hero Photo — ZERO overlay arrows */}
                    <div className="mt-5">
                      <div className="overflow-hidden rounded-2xl border-2 border-[#0A0A0A]/14 bg-[#F5F1EC]">
                        <div className="relative aspect-[16/9] max-h-[420px] w-full overflow-hidden">
                          {activePhoto && (
                            <img
                              src={activePhoto.src}
                              alt={activePhoto.alt}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-center transition-opacity duration-200"
                            />
                          )}
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[12.5px] font-bold text-[#756A61]">
                          {t.details.galleryLabel}
                          {gallery.length > 1 && (
                            <span dir="ltr" className="ms-2 tabular-nums text-[#0A0A0A]">
                              ({activeImageIndex + 1} / {gallery.length})
                            </span>
                          )}
                        </span>

                        {activePhoto && (
                          <button
                            type="button"
                            onClick={() => setIsZoomOpen(true)}
                            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-white px-4 py-1.5 text-[13px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white active:scale-[0.98]"
                          >
                            <Maximize2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
                            <span>{t.details.zoomLabel}</span>
                          </button>
                        )}
                      </div>

                      {/* Sleek Inset Thumbnail Strip */}
                      {gallery.length > 1 && (
                        <div className="mt-3 rounded-2xl border-2 border-[#0A0A0A]/10 bg-[#FAF7F2]/60 px-3 py-2.5">
                          <div
                            aria-label={t.details.galleryLabel}
                            className="montalaq-offers-hscroll overflow-x-auto px-1 pb-2"
                          >
                            <div className="flex w-max flex-nowrap gap-2.5">
                              {gallery.map((photo, idx) => {
                                const isActive = idx === activeImageIndex;
                                return (
                                  <button
                                    key={`${selectedCar.id}-thumb-${idx}`}
                                    type="button"
                                    onClick={() => setActiveImageIndex(idx)}
                                    aria-label={`${t.details.galleryLabel} ${idx + 1}`}
                                    className={`relative h-[62px] w-[96px] shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-all sm:h-[68px] sm:w-[110px] ${
                                      isActive
                                        ? 'border-[#C86A2B] ring-2 ring-[#E38A4B]/35 opacity-100'
                                        : 'border-[#0A0A0A]/15 opacity-65 hover:border-[#0A0A0A] hover:opacity-100'
                                    }`}
                                  >
                                    <img
                                      src={photo.src}
                                      alt={photo.alt}
                                      referrerPolicy="no-referrer"
                                      className="h-full w-full object-cover object-center"
                                    />
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Interactive Rental Plan Calculator Strip — Pure warm light tint, ZERO black card */}
                    <div className="mt-7 rounded-2xl border-2 border-[#C86A2B]/40 bg-[#FAF7F2] p-5 sm:p-6">
                      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div className="space-y-4 lg:flex-1">
                          <div>
                            <p className="text-[12px] font-bold text-[#A84E17]">
                              {t.details.planTitle}
                            </p>
                            <div className="mt-2 inline-flex flex-wrap gap-2">
                              {t.details.plans.map((plan) => {
                                const active = selectedPlan === plan.id;
                                return (
                                  <button
                                    key={plan.id}
                                    type="button"
                                    onClick={() => handlePlanSelect(plan.id)}
                                    className={`min-h-[40px] cursor-pointer rounded-xl border-2 px-4 text-[13px] font-bold transition-all ${
                                      active
                                        ? 'border-[#0A0A0A]/85 text-[#0A0A0A]'
                                        : 'border-[#0A0A0A]/18 bg-white text-[#4A433D] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                                    }`}
                                    style={active ? COPPER_BUTTON_STYLE : undefined}
                                  >
                                    {plan.label}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                            <div className="flex items-center gap-2.5">
                              <span className="text-[12.5px] font-bold text-[#756A61]">
                                {t.details.durationLabel}:
                              </span>
                              <button
                                type="button"
                                onClick={() => setPlanUnits((u) => Math.max(1, u - 1))}
                                aria-label="-"
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border-2 border-[#0A0A0A]/25 bg-white text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
                              >
                                <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
                              </button>
                              <span className="min-w-[62px] text-center text-[13.5px] font-extrabold tabular-nums text-[#0A0A0A]">
                                {planUnits}{' '}
                                {planUnits === 1
                                  ? t.details.plans.find((p) => p.id === selectedPlan)?.unitLabel
                                  : t.details.plans.find((p) => p.id === selectedPlan)?.pluralUnit}
                              </span>
                              <button
                                type="button"
                                onClick={() => setPlanUnits((u) => Math.min(24, u + 1))}
                                aria-label="+"
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border-2 border-[#0A0A0A]/25 bg-white text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
                              >
                                <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                              </button>
                            </div>

                            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#4A433D]">
                              <MapPin className="h-4 w-4 shrink-0 text-[#B4561C]" strokeWidth={2.2} />
                              {pickupLocationLabel}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-3 border-t-2 border-[#0A0A0A]/12 pt-4 lg:min-w-[230px] lg:border-t-0 lg:border-s-2 lg:pt-0 lg:ps-6">
                          <div>
                            <span className="block text-[11.5px] font-bold text-[#A84E17]">
                              {t.details.estimatedTotalLabel}
                            </span>
                            <span
                              dir="ltr"
                              className="mt-0.5 block text-[28px] font-extrabold leading-none tabular-nums text-[#0A0A0A]"
                            >
                              {formatPrice(computePlanTotal(selectedCar, selectedPlan, planUnits))}{' '}
                              <span className="text-[13px] font-bold text-[#4A433D]">
                                {t.currencyLabel}
                              </span>
                            </span>
                          </div>

                          {selectedCar.available ? (
                            <button
                              type="button"
                              onClick={() => {
                                const days =
                                  selectedPlan === 'monthly'
                                    ? planUnits * 30
                                    : selectedPlan === 'weekly'
                                      ? planUnits * 7
                                      : planUnits;
                                const today = getTodayIso();
                                setPickupDate(today);
                                setReturnDate(addDaysIso(today, Math.max(1, days)));
                                setModalMode('booking');
                              }}
                              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A]/85 px-5 py-3 text-[14.5px] font-extrabold text-[#0A0A0A] transition-transform hover:brightness-95 active:scale-[0.985] sm:whitespace-nowrap"
                              style={COPPER_BUTTON_STYLE}
                            >
                              <span>{t.details.bookNowCta}</span>
                              <DirectionalArrow className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                closeCarModal();
                                onNavigateContact();
                              }}
                              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-white px-5 py-3 text-[14.5px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white active:scale-[0.985] sm:whitespace-nowrap"
                            >
                              <span>{t.details.requestBranchContactCta}</span>
                              <DirectionalArrow className="h-4 w-4 shrink-0" strokeWidth={2.4} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Description & Full Hairline Specs Grid */}
                    <div className="mt-7 border-t-2 border-[#0A0A0A]/15 pt-6">
                      <h3 className="text-[16px] font-extrabold text-[#0A0A0A]">
                        {selectedCar.name}
                      </h3>
                      <p className="mt-2.5 max-w-[70ch] text-[14.5px] leading-[1.9] text-[#4A433D]">
                        {selectedCar.description}
                      </p>

                      <h4 className="mt-6 text-[13px] font-extrabold text-[#A84E17]">
                        {t.details.specsTitle}
                      </h4>
                      <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-4 border-t-2 border-[#0A0A0A]/10 pt-4 sm:grid-cols-4">
                        {[
                          { label: t.details.specLabels.engine, value: selectedCar.engine },
                          { label: t.details.specLabels.transmission, value: selectedCar.transmission },
                          { label: t.details.specLabels.fuel, value: selectedCar.fuel },
                          { label: t.details.specLabels.drive, value: selectedCar.drive },
                          { label: t.details.specLabels.seats, value: t.card.seatsLabel(selectedCar.seats) },
                          { label: t.details.specLabels.bags, value: t.card.bagsLabel(selectedCar.bags) },
                          { label: t.details.specLabels.year, value: String(selectedCar.year) },
                          { label: t.details.specLabels.color, value: selectedCar.color },
                        ].map((spec) => (
                          <div key={spec.label}>
                            <dt className="text-[11.5px] font-semibold text-[#756A61]">
                              {spec.label}
                            </dt>
                            <dd className="mt-0.5 text-[14px] font-extrabold text-[#0A0A0A]">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* Features & Requirements Split */}
                    <div className="mt-7 grid grid-cols-1 gap-7 border-t-2 border-[#0A0A0A]/15 pt-6 md:grid-cols-2">
                      <div>
                        <h3 className="text-[16px] font-extrabold text-[#0A0A0A]">
                          {t.details.featuresTitle}
                        </h3>
                        <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#4A433D]">
                          {selectedCar.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2.5">
                              <Check className="mt-1 h-4 w-4 shrink-0 text-[#B4561C]" strokeWidth={2.6} />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-t-2 border-[#0A0A0A]/10 pt-6 md:border-t-0 md:border-s-2 md:pt-0 md:ps-7">
                        <h3 className="text-[16px] font-extrabold text-[#0A0A0A]">
                          {t.details.requirementsTitle}
                        </h3>
                        <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#4A433D]">
                          {selectedCar.requirements.map((req) => (
                            <li key={req} className="flex items-start gap-2.5">
                              <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[#0A0A0A]" strokeWidth={2.2} />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <p className="mt-7 flex items-start gap-2 border-t-2 border-[#0A0A0A]/10 pt-4 text-[12px] font-medium text-[#756A61] sm:items-center">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B4561C] sm:mt-0" strokeWidth={2.2} />
                      <span>{t.details.previewNote}</span>
                    </p>
                  </>
                )}

                {/* Quick Booking Form — Direct Riyadh pickup, NO branches dropdown */}
                {modalMode === 'booking' && (
                  <div className="mx-auto max-w-[680px]">
                    <div className="flex flex-wrap items-center gap-4 border-b-2 border-[#0A0A0A]/12 pb-5">
                      <img
                        src={selectedCar.image}
                        alt={selectedCar.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-16 w-24 shrink-0 rounded-xl border-2 border-[#0A0A0A]/14 bg-[#F5F1EC] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] font-bold text-[#A84E17]">
                          {selectedCar.categoryLabel} · {selectedCar.year}
                        </p>
                        <h2 className="truncate text-[20px] font-extrabold text-[#0A0A0A]">
                          {selectedCar.name}
                        </h2>
                        <p className="text-[12.5px] font-medium text-[#756A61]">
                          {t.booking.subtitle}
                        </p>
                      </div>
                    </div>

                    <form onSubmit={handleBookingSubmit} className="mt-5 space-y-4">
                      {/* Fixed Riyadh pickup notice (zero branches) */}
                      <div className="flex items-center gap-2 rounded-xl border-2 border-[#0A0A0A]/10 bg-[#FAF7F2] px-4 py-3 text-[13.5px] font-bold text-[#0A0A0A]">
                        <MapPin className="h-4 w-4 shrink-0 text-[#B4561C]" strokeWidth={2.3} />
                        <span>
                          {t.booking.branchLabel}:{' '}
                          <span className="text-[#A84E17]">{pickupLocationLabel}</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="booking-pickup"
                            className="mb-1.5 flex items-center gap-1.5 text-[13px] font-bold text-[#0A0A0A]"
                          >
                            <Calendar className="h-3.5 w-3.5 text-[#B4561C]" />
                            {t.booking.pickupDateLabel}
                          </label>
                          <input
                            id="booking-pickup"
                            type="date"
                            dir="ltr"
                            value={pickupDate}
                            min={getTodayIso()}
                            onChange={(e) => setPickupDate(e.target.value)}
                            className="h-[46px] w-full rounded-xl border-2 border-[#0A0A0A]/18 bg-white px-3.5 text-[14px] font-semibold text-[#0A0A0A] focus:border-[#C86A2B] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="booking-return"
                            className="mb-1.5 flex items-center gap-1.5 text-[13px] font-bold text-[#0A0A0A]"
                          >
                            <Calendar className="h-3.5 w-3.5 text-[#B4561C]" />
                            {t.booking.returnDateLabel}
                          </label>
                          <input
                            id="booking-return"
                            type="date"
                            dir="ltr"
                            value={returnDate}
                            min={addDaysIso(pickupDate, 1)}
                            onChange={(e) => setReturnDate(e.target.value)}
                            className="h-[46px] w-full rounded-xl border-2 border-[#0A0A0A]/18 bg-white px-3.5 text-[14px] font-semibold text-[#0A0A0A] focus:border-[#C86A2B] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="booking-name"
                            className="mb-1.5 block text-[13px] font-bold text-[#0A0A0A]"
                          >
                            {t.booking.nameLabel}
                          </label>
                          <input
                            id="booking-name"
                            type="text"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder={t.booking.namePlaceholder}
                            className="h-[46px] w-full rounded-xl border-2 border-[#0A0A0A]/18 bg-white px-3.5 text-[14px] font-medium text-[#0A0A0A] placeholder:text-[#756A61]/70 focus:border-[#C86A2B] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="booking-phone"
                            className="mb-1.5 block text-[13px] font-bold text-[#0A0A0A]"
                          >
                            {t.booking.phoneLabel}
                          </label>
                          <input
                            id="booking-phone"
                            type="tel"
                            dir="ltr"
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            placeholder={t.booking.phonePlaceholder}
                            className="h-[46px] w-full rounded-xl border-2 border-[#0A0A0A]/18 bg-white px-3.5 text-start text-[14px] font-medium text-[#0A0A0A] placeholder:text-[#756A61]/70 focus:border-[#C86A2B] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-notes"
                          className="mb-1.5 block text-[13px] font-bold text-[#0A0A0A]"
                        >
                          {t.booking.notesLabel}
                        </label>
                        <textarea
                          id="booking-notes"
                          rows={2}
                          value={customerNotes}
                          onChange={(e) => setCustomerNotes(e.target.value)}
                          placeholder={t.booking.notesPlaceholder}
                          className="w-full rounded-xl border-2 border-[#0A0A0A]/18 bg-white px-3.5 py-2.5 text-[14px] font-medium text-[#0A0A0A] placeholder:text-[#756A61]/70 focus:border-[#C86A2B] focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#C86A2B]/40 bg-[#FAF7F2] p-4">
                        <div>
                          <p className="text-[12.5px] font-bold text-[#A84E17]">
                            {t.booking.summaryTotalLabel}
                          </p>
                          <p className="text-[12px] font-semibold text-[#756A61]">
                            {bookingDays > 0
                              ? t.booking.summaryDaysLabel(bookingDays)
                              : t.booking.dateError}
                          </p>
                        </div>
                        <span
                          dir="ltr"
                          className="text-[24px] font-extrabold tabular-nums text-[#0A0A0A]"
                        >
                          {formatPrice(bookingDays > 0 ? bookingEstimate : selectedCar.dailyPrice)}{' '}
                          {t.currencyLabel}
                        </span>
                      </div>

                      {bookingError && (
                        <p
                          role="alert"
                          className="rounded-xl border-2 border-[#DC2626]/35 bg-[#DC2626]/6 px-4 py-2.5 text-[13px] font-bold text-[#DC2626]"
                        >
                          {bookingError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A]/85 px-5 py-3 text-[15px] font-extrabold text-[#0A0A0A] transition-transform hover:brightness-95 active:scale-[0.985]"
                        style={COPPER_BUTTON_STYLE}
                      >
                        <span>{t.booking.submitCta}</span>
                        <DirectionalArrow className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                      </button>
                    </form>
                  </div>
                )}

                {/* Booking Confirmation Receipt */}
                {modalMode === 'confirmed' && (
                  <div className="mx-auto max-w-[560px] py-4 text-center">
                    <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#C86A2B]/35 bg-[#E38A4B]/16 text-[#A84E17]">
                      <CheckCircle2 className="h-8 w-8" strokeWidth={2.4} />
                    </div>
                    <h2 className="mt-4 text-[22px] font-extrabold text-[#0A0A0A]">
                      {t.booking.successTitle}
                    </h2>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#4A433D]">
                      {t.booking.successDesc}
                    </p>

                    <dl className="mt-6 space-y-2.5 rounded-2xl border-2 border-[#0A0A0A]/12 bg-[#FAF7F2] p-5 text-start text-[13.5px]">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="font-semibold text-[#756A61]">{t.booking.successRefLabel}</dt>
                        <dd dir="ltr" className="font-extrabold tabular-nums text-[#0A0A0A]">
                          {bookingRef}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="font-semibold text-[#756A61]">{t.compare.rows.category}</dt>
                        <dd className="font-bold text-[#0A0A0A]">{selectedCar.name}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="font-semibold text-[#756A61]">{t.booking.branchLabel}</dt>
                        <dd className="font-bold text-[#A84E17]">{pickupLocationLabel}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="font-semibold text-[#756A61]">{t.details.durationLabel}</dt>
                        <dd className="font-bold text-[#0A0A0A]">
                          {t.booking.summaryDaysLabel(Math.max(1, bookingDays))}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t-2 border-[#0A0A0A]/12 pt-3">
                        <dt className="font-bold text-[#A84E17]">{t.booking.summaryTotalLabel}</dt>
                        <dd dir="ltr" className="text-[19px] font-extrabold tabular-nums text-[#0A0A0A]">
                          {formatPrice(bookingEstimate)} {t.currencyLabel}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setModalMode('details')}
                        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-xl border-2 border-[#0A0A0A] bg-white px-4 py-2 text-[14px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white"
                      >
                        {t.booking.backToCarCta}
                      </button>
                      <button
                        type="button"
                        onClick={closeCarModal}
                        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-xl border-2 border-[#0A0A0A]/85 px-4 py-2 text-[14px] font-extrabold text-[#0A0A0A] transition-transform hover:brightness-95"
                        style={COPPER_BUTTON_STYLE}
                      >
                        {t.booking.backToFleetCta}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. SIDE-BY-SIDE COMPARISON MODAL — Pure white + copper sculpted scrollbars */}
      {isCompareOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-heading"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0A0A0A]/55 p-3 backdrop-blur-sm sm:p-5 lg:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCompareOpen(false);
          }}
        >
          <div className="flex max-h-[90dvh] w-full max-w-[1040px] flex-col overflow-hidden rounded-[24px] border-2 border-[#0A0A0A]/18 bg-white shadow-[0_32px_72px_-20px_rgba(10,10,10,0.45)]">
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b-2 border-[#0A0A0A]/12 bg-white px-4 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={() => setIsCompareOpen(false)}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-white px-4 py-1.5 text-[14px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white"
              >
                {isArabic ? (
                  <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.4} />
                ) : (
                  <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2.4} />
                )}
                <span>{t.compare.backLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCompareIds([]);
                  setIsCompareOpen(false);
                }}
                className="cursor-pointer text-[13px] font-bold text-[#DC2626] underline-offset-2 hover:underline"
              >
                {t.compare.clearBtn}
              </button>
            </div>

            <div className="px-1 sm:px-2 flex-1 min-h-0 flex flex-col">
              <div className="montalaq-modal-vscroll flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
                <h2 id="compare-heading" className="text-[22px] font-extrabold text-[#0A0A0A]">
                  {t.compare.modalTitle}
                </h2>
                <p className="mt-1 text-[13.5px] text-[#4A433D]">{t.compare.modalSubtitle}</p>

                {comparedCars.length === 1 && (
                  <p className="mt-4 rounded-xl border-2 border-[#0A0A0A]/12 bg-[#FAF7F2] px-4 py-3 text-[13px] font-bold text-[#0A0A0A]">
                    {t.compare.needMoreHint}
                  </p>
                )}

                <div className="montalaq-offers-hscroll mt-5 overflow-x-auto pb-3">
                  <table className="w-full min-w-[560px] border-separate border-spacing-0 overflow-hidden rounded-2xl border-2 border-[#0A0A0A]/14 bg-white text-[13.5px]">
                    <thead>
                      <tr className="bg-[#FAF7F2]">
                        <th className="w-[150px] border-b-2 border-[#0A0A0A]/12 p-4 text-start text-[12.5px] font-bold text-[#756A61]">
                          —
                        </th>
                        {comparedCars.map((car) => (
                          <th
                            key={car.id}
                            className="border-s-2 border-b-2 border-[#0A0A0A]/12 p-4 text-start align-top"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <img
                                src={car.image}
                                alt={car.imageAlt}
                                referrerPolicy="no-referrer"
                                className="h-20 w-28 rounded-xl border-2 border-[#0A0A0A]/12 bg-[#F5F1EC] object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => toggleCompare(car.id)}
                                aria-label={`${t.compare.removeAria}: ${car.name}`}
                                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#756A61] hover:bg-[#0A0A0A]/8 hover:text-[#DC2626]"
                              >
                                <X className="h-4 w-4" strokeWidth={2.4} />
                              </button>
                            </div>
                            <p className="mt-2.5 text-[15px] font-extrabold text-[#0A0A0A]">
                              {car.name}
                            </p>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { label: isArabic ? 'الشركة' : 'Brand', get: (c: CarItem) => c.brand },
                        { label: t.compare.rows.category, get: (c: CarItem) => c.categoryLabel },
                        { label: t.compare.rows.year, get: (c: CarItem) => String(c.year), ltr: true },
                        {
                          label: t.compare.rows.daily,
                          get: (c: CarItem) => `${formatPrice(c.dailyPrice)} ${t.currencyLabel}`,
                          ltr: true,
                          highlight: true,
                        },
                        {
                          label: t.compare.rows.weekly,
                          get: (c: CarItem) => `${formatPrice(c.weeklyPrice)} ${t.currencyLabel}`,
                          ltr: true,
                        },
                        {
                          label: t.compare.rows.monthly,
                          get: (c: CarItem) => `${formatPrice(c.monthlyPrice)} ${t.currencyLabel}`,
                          ltr: true,
                        },
                        { label: t.compare.rows.seats, get: (c: CarItem) => t.card.seatsLabel(c.seats) },
                        { label: t.compare.rows.bags, get: (c: CarItem) => t.card.bagsLabel(c.bags) },
                        { label: t.compare.rows.transmission, get: (c: CarItem) => c.transmission },
                        { label: t.compare.rows.fuel, get: (c: CarItem) => c.fuel },
                        { label: t.compare.rows.engine, get: (c: CarItem) => c.engine },
                        { label: t.compare.rows.drive, get: (c: CarItem) => c.drive },
                        {
                          label: t.compare.rows.availability,
                          get: (c: CarItem) => (c.available ? t.card.availableLabel : t.card.unavailableLabel),
                        },
                      ].map((row) => (
                        <tr key={row.label}>
                          <td className="border-b border-[#0A0A0A]/10 bg-[#FAF7F2]/55 px-4 py-3 font-bold text-[#756A61]">
                            {row.label}
                          </td>
                          {comparedCars.map((car) => (
                            <td
                              key={`${car.id}-${row.label}`}
                              className={`border-s-2 border-b border-[#0A0A0A]/10 px-4 py-3 tabular-nums ${
                                row.highlight ? 'font-extrabold text-[#A84E17]' : 'font-semibold text-[#0A0A0A]'
                              }`}
                            >
                              <span dir={row.ltr ? 'ltr' : undefined}>{row.get(car)}</span>
                            </td>
                          ))}
                        </tr>
                      ))}
                      <tr>
                        <td className="bg-[#FAF7F2]/55 px-4 py-3.5" />
                        {comparedCars.map((car) => (
                          <td key={`${car.id}-cta`} className="border-s-2 border-[#0A0A0A]/10 px-4 py-3.5">
                            <button
                              type="button"
                              onClick={() => {
                                setIsCompareOpen(false);
                                openCarModal(car, car.available ? 'booking' : 'details');
                              }}
                              className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-xl border-2 border-[#0A0A0A]/85 px-3 text-[13px] font-extrabold text-[#0A0A0A] transition-transform hover:brightness-95"
                              style={car.available ? COPPER_BUTTON_STYLE : undefined}
                            >
                              {car.available ? t.card.bookCta : t.card.detailsCta}
                            </button>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. FULL-SCREEN PHOTO ZOOM LIGHTBOX */}
      {selectedCar && isZoomOpen && activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.details.zoomLabel}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 p-4 backdrop-blur-xl sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsZoomOpen(false);
            }
          }}
        >
          <div
            className="flex max-h-full max-w-full flex-col items-center justify-center"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setIsZoomOpen(false);
              }
            }}
          >
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              aria-label={t.details.exitZoomLabel}
              className="mb-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#0A0A0A]/25 bg-white text-[#0A0A0A] shadow-[0_10px_28px_-6px_rgba(0,0,0,0.35)] transition-all duration-150 hover:scale-105 hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white active:scale-95"
            >
              <X className="h-5 w-5" strokeWidth={2.8} />
            </button>

            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              referrerPolicy="no-referrer"
              className="max-h-[78dvh] max-w-[92vw] rounded-2xl border-[6px] border-white bg-white object-contain shadow-[0_26px_70px_-14px_rgba(0,0,0,0.45)] select-none"
            />
          </div>
        </div>
      )}

      {/* 8. UNIFIED FLOATING FILTERS MODAL (no X button — only Apply & Clear) */}
      <FleetFiltersModal
        isOpen={isFiltersOpen}
        lang={lang}
        cars={t.cars}
        categories={t.categories}
        value={filters}
        onApply={(next) => setFilters(next)}
        onClose={() => setIsFiltersOpen(false)}
      />
    </div>
  );
}

export default CarsPage;

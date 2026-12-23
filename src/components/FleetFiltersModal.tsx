import { useEffect, useState } from 'react';
import { Check, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { CarCategory, CarItem, CarsLang, CarSortKey } from '../data/carsContent';

export interface FleetFilterState {
  category: CarCategory;
  brands: string[];
  minPrice: number;
  maxPrice: number;
  seats: 'all' | 5 | 7;
  fuel: string; // 'all' or value
  transmission: string; // 'all' or value
  drive: 'all' | 'fwd' | 'rwd' | 'awd';
  year: 'all' | 2025 | 2026;
  availableOnly: boolean;
  sortBy: CarSortKey;
}

export const FLEET_PRICE_MIN = 0;
export const FLEET_PRICE_MAX = 1000;

export const DEFAULT_FLEET_FILTERS: FleetFilterState = {
  category: 'all',
  brands: [],
  minPrice: FLEET_PRICE_MIN,
  maxPrice: FLEET_PRICE_MAX,
  seats: 'all',
  fuel: 'all',
  transmission: 'all',
  drive: 'all',
  year: 'all',
  availableOnly: false,
  sortBy: 'featured',
};

const COPPER_BUTTON_STYLE = {
  background: 'linear-gradient(135deg, #F3A86E 0%, #E38A4B 52%, #C86A2B 100%)',
} as const;

export function countActiveFleetFilters(f: FleetFilterState): number {
  let n = 0;
  if (f.category !== 'all') n += 1;
  if (f.brands.length > 0) n += 1;
  if (f.minPrice > FLEET_PRICE_MIN || f.maxPrice < FLEET_PRICE_MAX) n += 1;
  if (f.seats !== 'all') n += 1;
  if (f.fuel !== 'all') n += 1;
  if (f.transmission !== 'all') n += 1;
  if (f.drive !== 'all') n += 1;
  if (f.year !== 'all') n += 1;
  if (f.availableOnly) n += 1;
  if (f.sortBy !== 'featured') n += 1;
  return n;
}

function matchesDrive(carDrive: string, filterDrive: FleetFilterState['drive']): boolean {
  if (filterDrive === 'all') return true;
  const d = carDrive.toLowerCase();
  if (filterDrive === 'fwd') return d.includes('أمامي') || d.includes('fwd');
  if (filterDrive === 'rwd') return d.includes('خلفي') || d.includes('rwd');
  return d.includes('رباعي') || d.includes('awd') || d.includes('4wd');
}

export function filterAndSortCars(
  cars: CarItem[],
  f: FleetFilterState,
  searchQuery = ''
): CarItem[] {
  const q = searchQuery.trim().toLowerCase();
  const filtered = cars.filter((car) => {
    if (f.category !== 'all' && car.category !== f.category) return false;
    if (f.brands.length > 0 && !f.brands.includes(car.brand)) return false;
    if (car.dailyPrice < f.minPrice || car.dailyPrice > f.maxPrice) return false;
    if (f.seats !== 'all' && car.seats !== f.seats) return false;
    if (f.fuel !== 'all' && car.fuel !== f.fuel) return false;
    if (f.transmission !== 'all' && car.transmission !== f.transmission) return false;
    if (!matchesDrive(car.drive, f.drive)) return false;
    if (f.year !== 'all' && car.year !== f.year) return false;
    if (f.availableOnly && !car.available) return false;
    if (q) {
      const hay = `${car.name} ${car.brand} ${car.trim} ${car.categoryLabel} ${car.color} ${car.year} ${car.fuel} ${car.transmission}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  if (f.sortBy === 'price-asc') {
    sorted.sort((a, b) => a.dailyPrice - b.dailyPrice);
  } else if (f.sortBy === 'price-desc') {
    sorted.sort((a, b) => b.dailyPrice - a.dailyPrice);
  } else if (f.sortBy === 'year-desc') {
    sorted.sort((a, b) => b.year - a.year || a.featuredRank - b.featuredRank);
  } else {
    sorted.sort((a, b) => a.featuredRank - b.featuredRank);
  }
  return sorted;
}

export interface FleetFiltersModalProps {
  isOpen: boolean;
  lang: CarsLang;
  cars: CarItem[];
  categories: { id: CarCategory; label: string }[];
  value: FleetFilterState;
  onApply: (next: FleetFilterState) => void;
  onClose: () => void;
}

export function FleetFiltersModal({
  isOpen,
  lang,
  cars,
  categories,
  value,
  onApply,
  onClose,
}: FleetFiltersModalProps) {
  const isArabic = lang === 'ar';
  const currency = isArabic ? 'ر.س' : 'SAR';

  const [draft, setDraft] = useState<FleetFilterState>(value);

  useEffect(() => {
    if (isOpen) {
      setDraft(value);
    }
  }, [isOpen, value]);

  if (!isOpen) return null;

  const uniqueBrands = Array.from(new Set(cars.map((c) => c.brand)));
  const uniqueFuels = Array.from(new Set(cars.map((c) => c.fuel)));
  const uniqueTransmissions = Array.from(new Set(cars.map((c) => c.transmission)));

  const matchedCount = filterAndSortCars(cars, draft).length;

  function toggleBrand(brand: string) {
    setDraft((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter((b) => b !== brand)
        : [...prev.brands, brand],
    }));
  }

  function handleClear() {
    setDraft(DEFAULT_FLEET_FILTERS);
  }

  function handleApply() {
    onApply(draft);
    onClose();
  }

  const copy = isArabic
    ? {
        title: 'تخصيص وفلاتر الأسطول',
        subtitle: 'اضبط الفئة، الماركة، الميزانية اليومية، والمواصفات للوصول للسيارة الأنسب بدقة.',
        matched: (n: number) =>
          n === 0 ? 'لا توجد سيارات مطابقة حالياً' : n === 1 ? 'سيارة واحدة مطابقة' : n === 2 ? 'سيارتان مطابقتان' : `${n} سيارات مطابقة`,
        category: 'فئة السيارة',
        brand: 'الشركة / الماركة',
        allBrands: 'جميع الشركات',
        priceRange: 'نطاق السعر اليومي',
        from: 'الحد الأدنى',
        to: 'الحد الأعلى',
        seats: 'عدد المقاعد',
        allSeats: 'الكل',
        seatsOption: (n: number) => `${n} مقاعد`,
        fuel: 'نوع الوقود',
        transmission: 'ناقل الحركة',
        drive: 'نظام الدفع',
        driveOptions: [
          { id: 'all' as const, label: 'الكل' },
          { id: 'fwd' as const, label: 'دفع أمامي' },
          { id: 'rwd' as const, label: 'دفع خلفي' },
          { id: 'awd' as const, label: 'دفع رباعي' },
        ],
        year: 'سنة الموديل',
        allLabel: 'الكل',
        availability: 'حالة التوافر',
        availableAll: 'كل السيارات',
        availableOnly: 'المتاحة الآن فقط',
        sortBy: 'ترتيب النتائج',
        sortOptions: [
          { id: 'featured' as CarSortKey, label: 'الأكثر طلباً' },
          { id: 'price-asc' as CarSortKey, label: 'السعر: من الأقل' },
          { id: 'price-desc' as CarSortKey, label: 'السعر: من الأعلى' },
          { id: 'year-desc' as CarSortKey, label: 'الأحدث موديلاً' },
        ],
        clearBtn: 'مسح الفلاتر',
        applyBtn: 'تطبيق النتائج',
      }
    : {
        title: 'Customize & Filter Fleet',
        subtitle: 'Refine by class, brand, daily budget, and specifications to find your ideal vehicle.',
        matched: (n: number) =>
          n === 0 ? 'No matching vehicles' : n === 1 ? '1 matching vehicle' : `${n} matching vehicles`,
        category: 'Vehicle Class',
        brand: 'Brand / Make',
        allBrands: 'All Brands',
        priceRange: 'Daily Rate Range',
        from: 'Minimum',
        to: 'Maximum',
        seats: 'Seating Capacity',
        allSeats: 'All',
        seatsOption: (n: number) => `${n} seats`,
        fuel: 'Fuel Type',
        transmission: 'Transmission',
        drive: 'Drivetrain',
        driveOptions: [
          { id: 'all' as const, label: 'All' },
          { id: 'fwd' as const, label: 'FWD' },
          { id: 'rwd' as const, label: 'RWD' },
          { id: 'awd' as const, label: 'AWD / 4WD' },
        ],
        year: 'Model Year',
        allLabel: 'All',
        availability: 'Availability',
        availableAll: 'All vehicles',
        availableOnly: 'Available now only',
        sortBy: 'Sort Results',
        sortOptions: [
          { id: 'featured' as CarSortKey, label: 'Most Popular' },
          { id: 'price-asc' as CarSortKey, label: 'Price: Low to High' },
          { id: 'price-desc' as CarSortKey, label: 'Price: High to Low' },
          { id: 'year-desc' as CarSortKey, label: 'Newest Model' },
        ],
        clearBtn: 'Clear',
        applyBtn: 'Apply Filters',
      };

  const chipClass = (active: boolean) =>
    `inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-2 px-3.5 py-1.5 text-[13px] font-bold transition-all duration-150 ${
      active
        ? 'border-[#0A0A0A]/85 text-[#0A0A0A]'
        : 'border-[#0A0A0A]/18 bg-white text-[#0A0A0A] hover:border-[#0A0A0A]'
    }`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="montalaq-filters-title"
      dir={isArabic ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-[#0A0A0A]/55 p-3 backdrop-blur-sm sm:p-6"
      style={{
        fontFamily: isArabic
          ? '"Cairo", system-ui, -apple-system, sans-serif'
          : '"Inter", system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Floating centered white panel — intentionally NO X button (only Apply & Clear at bottom) */}
      <div className="flex max-h-[88dvh] w-full max-w-[780px] flex-col overflow-hidden rounded-[24px] border-2 border-[#0A0A0A]/18 bg-white shadow-[0_32px_72px_-18px_rgba(10,10,10,0.45)]">
        {/* Clean Header */}
        <div className="shrink-0 border-b-2 border-[#0A0A0A]/12 bg-white px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#C86A2B]/35 bg-[#E38A4B]/14 text-[#A84E17]">
                <SlidersHorizontal className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <div>
                <h2
                  id="montalaq-filters-title"
                  className="text-[17px] font-extrabold text-[#0A0A0A] sm:text-[20px]"
                >
                  {copy.title}
                </h2>
                <p className="text-[12px] font-medium text-[#756A61] sm:text-[13px]">
                  {copy.subtitle}
                </p>
              </div>
            </div>
            <span className="text-[12.5px] font-extrabold tabular-nums text-[#A84E17]">
              {copy.matched(matchedCount)}
            </span>
          </div>
        </div>

        {/* Scrollable Filter Sections with sculpted inset copper scrollbar */}
        <div className="px-1 sm:px-2 flex-1 min-h-0 flex flex-col">
          <div className="montalaq-modal-vscroll flex-1 space-y-6 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
            {/* 1. Sort & Availability First for fastest access */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-[13px] font-extrabold text-[#0A0A0A]">{copy.sortBy}</p>
                <select
                  value={draft.sortBy}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, sortBy: e.target.value as CarSortKey }))
                  }
                  className="h-[44px] w-full rounded-xl border-2 border-[#0A0A0A]/20 bg-[#FAF7F2]/60 px-3.5 text-[13.5px] font-bold text-[#0A0A0A] focus:border-[#C86A2B] focus:bg-white focus:outline-none"
                >
                  {copy.sortOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="mb-2 text-[13px] font-extrabold text-[#0A0A0A]">{copy.availability}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, availableOnly: false }))}
                    className={chipClass(!draft.availableOnly)}
                    style={!draft.availableOnly ? COPPER_BUTTON_STYLE : undefined}
                  >
                    {copy.availableAll}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, availableOnly: true }))}
                    className={chipClass(draft.availableOnly)}
                    style={draft.availableOnly ? COPPER_BUTTON_STYLE : undefined}
                  >
                    {copy.availableOnly}
                  </button>
                </div>
              </div>
            </div>

            {/* 2. Category */}
            <div className="border-t-2 border-[#0A0A0A]/10 pt-5">
              <p className="mb-2.5 text-[13.5px] font-extrabold text-[#0A0A0A]">{copy.category}</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = draft.category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setDraft((p) => ({ ...p, category: cat.id }))}
                      className={chipClass(active)}
                      style={active ? COPPER_BUTTON_STYLE : undefined}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Daily Price Range */}
            <div className="border-t-2 border-[#0A0A0A]/10 pt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[13.5px] font-extrabold text-[#0A0A0A]">{copy.priceRange}</p>
                <span dir="ltr" className="text-[13px] font-extrabold tabular-nums text-[#A84E17]">
                  {draft.minPrice} – {draft.maxPrice} {currency}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 rounded-xl border-2 border-[#0A0A0A]/10 bg-[#FAF7F2]/75 p-3.5">
                  <span className="text-[11.5px] font-bold text-[#756A61]">{copy.from}</span>
                  <input
                    type="range"
                    min={FLEET_PRICE_MIN}
                    max={FLEET_PRICE_MAX - 50}
                    step={25}
                    value={draft.minPrice}
                    onChange={(e) => {
                      const nextMin = Number(e.target.value);
                      setDraft((p) => ({
                        ...p,
                        minPrice: nextMin,
                        maxPrice: Math.max(p.maxPrice, nextMin + 50),
                      }));
                    }}
                    className="w-full accent-[#0A0A0A]"
                  />
                  <span dir="ltr" className="text-[12.5px] font-extrabold tabular-nums text-[#0A0A0A]">
                    {draft.minPrice} {currency}
                  </span>
                </label>

                <label className="flex flex-col gap-1.5 rounded-xl border-2 border-[#0A0A0A]/10 bg-[#FAF7F2]/75 p-3.5">
                  <span className="text-[11.5px] font-bold text-[#756A61]">{copy.to}</span>
                  <input
                    type="range"
                    min={FLEET_PRICE_MIN + 50}
                    max={FLEET_PRICE_MAX}
                    step={25}
                    value={draft.maxPrice}
                    onChange={(e) => {
                      const nextMax = Number(e.target.value);
                      setDraft((p) => ({
                        ...p,
                        maxPrice: nextMax,
                        minPrice: Math.min(p.minPrice, nextMax - 50),
                      }));
                    }}
                    className="w-full accent-[#C86A2B]"
                  />
                  <span dir="ltr" className="text-[12.5px] font-extrabold tabular-nums text-[#0A0A0A]">
                    {draft.maxPrice} {currency}
                  </span>
                </label>
              </div>
            </div>

            {/* 4. Brand / Make */}
            <div className="border-t-2 border-[#0A0A0A]/10 pt-5">
              <p className="mb-2.5 text-[13.5px] font-extrabold text-[#0A0A0A]">{copy.brand}</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setDraft((p) => ({ ...p, brands: [] }))}
                  className={chipClass(draft.brands.length === 0)}
                  style={draft.brands.length === 0 ? COPPER_BUTTON_STYLE : undefined}
                >
                  {copy.allBrands}
                </button>
                {uniqueBrands.map((brand) => {
                  const active = draft.brands.includes(brand);
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => toggleBrand(brand)}
                      className={chipClass(active)}
                      style={active ? COPPER_BUTTON_STYLE : undefined}
                    >
                      {active && <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.8} />}
                      <span>{brand}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Specs Row: Seats, Fuel, Transmission */}
            <div className="grid grid-cols-1 gap-5 border-t-2 border-[#0A0A0A]/10 pt-5 sm:grid-cols-3">
              <div>
                <p className="mb-2 text-[13px] font-extrabold text-[#0A0A0A]">{copy.seats}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, seats: 'all' }))}
                    className={chipClass(draft.seats === 'all')}
                    style={draft.seats === 'all' ? COPPER_BUTTON_STYLE : undefined}
                  >
                    {copy.allSeats}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, seats: 5 }))}
                    className={chipClass(draft.seats === 5)}
                    style={draft.seats === 5 ? COPPER_BUTTON_STYLE : undefined}
                  >
                    {copy.seatsOption(5)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, seats: 7 }))}
                    className={chipClass(draft.seats === 7)}
                    style={draft.seats === 7 ? COPPER_BUTTON_STYLE : undefined}
                  >
                    {copy.seatsOption(7)}
                  </button>
                </div>
              </div>

              <div>
                <p className="mb-2 text-[13px] font-extrabold text-[#0A0A0A]">{copy.fuel}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, fuel: 'all' }))}
                    className={chipClass(draft.fuel === 'all')}
                    style={draft.fuel === 'all' ? COPPER_BUTTON_STYLE : undefined}
                  >
                    {copy.allLabel}
                  </button>
                  {uniqueFuels.map((fuel) => {
                    const active = draft.fuel === fuel;
                    return (
                      <button
                        key={fuel}
                        type="button"
                        onClick={() => setDraft((p) => ({ ...p, fuel }))}
                        className={chipClass(active)}
                        style={active ? COPPER_BUTTON_STYLE : undefined}
                      >
                        {fuel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[13px] font-extrabold text-[#0A0A0A]">{copy.transmission}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, transmission: 'all' }))}
                    className={chipClass(draft.transmission === 'all')}
                    style={draft.transmission === 'all' ? COPPER_BUTTON_STYLE : undefined}
                  >
                    {copy.allLabel}
                  </button>
                  {uniqueTransmissions.map((tr) => {
                    const active = draft.transmission === tr;
                    return (
                      <button
                        key={tr}
                        type="button"
                        onClick={() => setDraft((p) => ({ ...p, transmission: tr }))}
                        className={chipClass(active)}
                        style={active ? COPPER_BUTTON_STYLE : undefined}
                      >
                        {tr}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 6. Drivetrain & Model Year */}
            <div className="grid grid-cols-1 gap-5 border-t-2 border-[#0A0A0A]/10 pt-5 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-[13px] font-extrabold text-[#0A0A0A]">{copy.drive}</p>
                <div className="flex flex-wrap gap-2">
                  {copy.driveOptions.map((opt) => {
                    const active = draft.drive === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDraft((p) => ({ ...p, drive: opt.id }))}
                        className={chipClass(active)}
                        style={active ? COPPER_BUTTON_STYLE : undefined}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[13px] font-extrabold text-[#0A0A0A]">{copy.year}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, year: 'all' }))}
                    className={chipClass(draft.year === 'all')}
                    style={draft.year === 'all' ? COPPER_BUTTON_STYLE : undefined}
                  >
                    {copy.allLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, year: 2026 }))}
                    className={chipClass(draft.year === 2026)}
                    style={draft.year === 2026 ? COPPER_BUTTON_STYLE : undefined}
                  >
                    2026
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, year: 2025 }))}
                    className={chipClass(draft.year === 2025)}
                    style={draft.year === 2025 ? COPPER_BUTTON_STYLE : undefined}
                  >
                    2025
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer — ONLY Clear & Apply buttons */}
        <div className="grid shrink-0 grid-cols-2 gap-3 border-t-2 border-[#0A0A0A]/12 bg-white px-5 py-4 sm:px-7">
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-white px-4 text-[14px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white active:scale-[0.985] sm:text-[14.5px]"
          >
            <RotateCcw className="h-4 w-4 shrink-0" strokeWidth={2.4} />
            <span>{copy.clearBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleApply}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A]/85 px-4 text-[14px] font-extrabold text-[#0A0A0A] transition-transform hover:brightness-95 active:scale-[0.985] sm:text-[15px]"
            style={COPPER_BUTTON_STYLE}
          >
            <Check className="h-4 w-4 shrink-0" strokeWidth={2.8} />
            <span>{copy.applyBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default FleetFiltersModal;

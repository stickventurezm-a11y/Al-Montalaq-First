import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Info,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  OFFERS_CONTENT,
  type OfferCategory,
  type OfferItem,
  type OffersLang,
} from '../data/offersContent';

export interface OffersPageProps {
  lang: OffersLang;
  onActionNotice: (message: string) => void;
  onNavigateContact: () => void;
  onNavigateCars: () => void;
  onBookOffer?: (offer: OfferItem) => void;
  initialOfferId?: string | null;
  onClearInitialOffer?: () => void;
}

const COPPER_BUTTON_STYLE = {
  background: 'linear-gradient(135deg, #F3A86E 0%, #E38A4B 52%, #C86A2B 100%)',
} as const;

export function OffersPage({
  lang,
  onActionNotice,
  onBookOffer,
  initialOfferId = null,
  onClearInitialOffer,
}: OffersPageProps) {
  const t = OFFERS_CONTENT[lang];
  const isArabic = lang === 'ar';
  const DirectionalArrow = isArabic ? ArrowLeft : ArrowRight;

  const [activeCategory, setActiveCategory] = useState<OfferCategory>('all');
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(initialOfferId);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  // Sync initial offer passed from homepage or external navigation
  useEffect(() => {
    if (initialOfferId) {
      setSelectedOfferId(initialOfferId);
      setActiveImageIndex(0);
      setIsZoomOpen(false);
      onClearInitialOffer?.();
    }
  }, [initialOfferId, onClearInitialOffer]);

  const featuredOffer = t.offers.find((item) => item.featured) ?? null;
  const gridOffers = t.offers.filter((item) => !item.featured);
  const filteredOffers =
    activeCategory === 'all'
      ? gridOffers
      : t.offers.filter((item) => item.category === activeCategory);

  const selectedOffer = selectedOfferId
    ? t.offers.find((item) => item.id === selectedOfferId) ?? null
    : null;
  const selectedOfferIndex = selectedOffer
    ? t.offers.findIndex((item) => item.id === selectedOffer.id) + 1
    : 0;

  const gallery = selectedOffer?.gallery ?? [];
  const activePhoto = gallery[activeImageIndex] ?? gallery[0] ?? null;

  const maxDiscount = t.offers.reduce(
    (max, item) => Math.max(max, item.discountPercent ?? 0),
    0
  );

  function getCategoryCount(catId: OfferCategory): number {
    if (catId === 'all') return t.offers.length;
    return t.offers.filter((item) => item.category === catId).length;
  }

  // Keyboard navigation & body scroll lock for Offer Details and Lightbox Zoom
  useEffect(() => {
    if (!selectedOffer) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isZoomOpen) {
          setIsZoomOpen(false);
        } else {
          setSelectedOfferId(null);
        }
      } else if (!isZoomOpen && gallery.length > 1) {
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
  }, [selectedOffer, isZoomOpen, gallery.length, isArabic]);

  function openOfferDetails(offerId: string) {
    setSelectedOfferId(offerId);
    setActiveImageIndex(0);
    setIsZoomOpen(false);
  }

  function closeOfferDetails() {
    setIsZoomOpen(false);
    setSelectedOfferId(null);
  }

  function handleBookOffer(offer: OfferItem) {
    if (onBookOffer) {
      closeOfferDetails();
      onBookOffer(offer);
      return;
    }
    const msg = isArabic
      ? `تم اختيار عرض: ${offer.carName} — سيتم التأكيد من فريقنا في الرياض.`
      : `Selected offer: ${offer.carName} — confirmed directly by our Riyadh team.`;
    onActionNotice(msg);
  }

  return (
    <div
      id="offers-page"
      dir={t.dir}
      className="relative w-full overflow-x-clip bg-white text-[#0A0A0A]"
      style={{
        fontFamily: isArabic
          ? '"Cairo", system-ui, -apple-system, sans-serif'
          : '"Inter", system-ui, -apple-system, sans-serif',
      }}
    >
      {/* 1. ARCHITECTURAL HERO — Balanced two-line headline & crisp 3-metric strip */}
      <section className="relative overflow-hidden px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-12 lg:px-8 lg:pt-16 lg:pb-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[320px] opacity-80"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 0%, rgba(227,138,75,0.14) 0%, rgba(255,255,255,0) 74%)',
          }}
        />

        <div className="relative mx-auto max-w-[1240px] text-center">
          <div className="mx-auto mb-5 h-[2px] w-12 rounded-full bg-[#C86A2B]" aria-hidden="true" />

          <p className="text-[12px] font-bold tracking-[0.04em] text-[#A84E17] sm:text-[13px]">
            {t.hero.kicker}
          </p>

          <h1
            className="mx-auto mt-3.5 font-extrabold leading-[1.32] tracking-[-0.015em] text-[#0A0A0A]"
            style={{ fontSize: 'clamp(1.75rem, 4.3vw, 3.25rem)' }}
          >
            <span className="block">{t.hero.titleLineOne}</span>
            <span className="mt-1 block bg-gradient-to-l from-[#A84E17] via-[#C86A2B] to-[#E38A4B] bg-clip-text text-transparent">
              {t.hero.titleLineTwo}
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-[54ch] text-[14.5px] leading-[1.9] text-[#4A433D] sm:text-[16px]">
            {t.hero.description}
          </p>

          {/* Clean, symmetric 3-metric bar — crisp dividers, balanced on 320px through desktop */}
          <div className="mx-auto mt-8 max-w-[680px] rounded-2xl border-2 border-[#0A0A0A]/12 bg-[#FAF7F2]/60 px-2 py-4 sm:mt-9 sm:px-6 sm:py-5">
            <div className="grid grid-cols-3 items-center">
              <div className="flex flex-col items-center justify-center px-1.5 sm:px-4">
                <span
                  dir="ltr"
                  className="text-[22px] font-extrabold leading-none tabular-nums text-[#0A0A0A] sm:text-[30px]"
                >
                  {String(t.offers.length).padStart(2, '0')}
                </span>
                <span className="mt-1.5 whitespace-nowrap text-[11px] font-bold text-[#756A61] sm:text-[13px]">
                  {isArabic ? 'عروض نشطة' : 'Active offers'}
                </span>
              </div>

              <div className="flex flex-col items-center justify-center border-s-2 border-[#0A0A0A]/12 px-1.5 sm:px-4">
                <span
                  dir="ltr"
                  className="text-[22px] font-extrabold leading-none tabular-nums text-[#A84E17] sm:text-[30px]"
                >
                  {maxDiscount}%
                </span>
                <span className="mt-1.5 whitespace-nowrap text-[11px] font-bold text-[#756A61] sm:text-[13px]">
                  {isArabic ? 'أعلى توفير' : 'Max savings'}
                </span>
              </div>

              <div className="flex flex-col items-center justify-center border-s-2 border-[#0A0A0A]/12 px-1.5 sm:px-4">
                <span
                  dir="ltr"
                  className="text-[22px] font-extrabold leading-none tabular-nums text-[#0A0A0A] sm:text-[30px]"
                >
                  04
                </span>
                <span className="mt-1.5 whitespace-nowrap text-[11px] font-bold text-[#756A61] sm:text-[13px]">
                  {isArabic ? 'فئات مرنة' : 'Flexible tiers'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OFFERS EXPLORER & REORDERED FILTERS — Inset sleek copper scrollbar */}
      <section
        id="offers-grid-section"
        className="px-4 pb-12 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16"
      >
        <div className="mx-auto max-w-[1240px] border-t-2 border-[#0A0A0A]/20 pt-9 sm:pt-11">
          {/* Header + live result indicator */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[12.5px] font-bold text-[#A84E17]">{t.categories.kicker}</p>
              <h2 className="mt-1.5 text-[24px] font-extrabold tracking-tight text-[#0A0A0A] sm:text-[30px]">
                {t.categories.title}
              </h2>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#4A433D] sm:text-[15.5px]">
                {t.categories.subtitle}
              </p>
            </div>

            <p className="shrink-0 text-[12.5px] font-bold tabular-nums text-[#756A61]">
              {isArabic
                ? `المعروض حالياً: ${String(filteredOffers.length).padStart(2, '0')} من ${String(
                    activeCategory === 'all' ? gridOffers.length : t.offers.length
                  ).padStart(2, '0')}`
                : `Showing ${String(filteredOffers.length).padStart(2, '0')} offers`}
            </p>
          </div>

          {/* Inset architectural filter dock — scrollbar sits comfortably INSIDE, never touching screen edges */}
          <div className="mt-6 rounded-2xl border-2 border-[#0A0A0A]/14 bg-[#FAF7F2]/65 px-3 py-3 sm:px-4 sm:py-3.5">
            <div className="montalaq-offers-hscroll overflow-x-auto px-1 pb-2.5 sm:px-2">
              <div
                role="tablist"
                aria-label={t.categories.title}
                className="flex w-max min-w-full flex-nowrap items-center justify-start gap-2.5 sm:justify-center lg:justify-start"
              >
                {t.categories.items.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  const count = getCategoryCount(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border-2 px-4 py-2 text-[13.5px] font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86A2B] sm:px-5 sm:text-[14px] ${
                        isActive
                          ? 'border-[#0A0A0A]/85 text-[#0A0A0A]'
                          : 'border-[#0A0A0A]/20 bg-white text-[#0A0A0A] hover:border-[#0A0A0A]'
                      }`}
                      style={isActive ? COPPER_BUTTON_STYLE : undefined}
                    >
                      <span>{cat.label}</span>
                      <span
                        dir="ltr"
                        className={`text-[11.5px] font-extrabold tabular-nums ${
                          isActive ? 'text-[#0A0A0A]/75' : 'text-[#A84E17]'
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

          {/* Editorial Offers Grid — Unobstructed photo + open hairline price layout (NOT copy-paste boxes) */}
          {filteredOffers.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {filteredOffers.map((offer, idx) => (
                <article
                  key={offer.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#0A0A0A]/14 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C86A2B]"
                >
                  {/* Top editorial bar ABOVE photo — keeps the car silhouette completely unobstructed */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#0A0A0A]/10 px-4 py-3 sm:px-5">
                    <div className="flex items-center gap-2 text-[12px] font-bold">
                      <span
                        dir="ltr"
                        className="tabular-nums text-[#0A0A0A]/45"
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true" className="text-[#0A0A0A]/20">
                        /
                      </span>
                      <span className="text-[#A84E17]">{offer.categoryLabel}</span>
                    </div>

                    {typeof offer.discountPercent === 'number' && (
                      <span
                        dir="ltr"
                        className="text-[12.5px] font-extrabold tabular-nums text-[#DC2626]"
                      >
                        -{offer.discountPercent}%
                      </span>
                    )}
                  </div>

                  {/* Pure unobstructed car photo */}
                  <button
                    type="button"
                    onClick={() => openOfferDetails(offer.id)}
                    aria-label={`${t.card.detailsCta}: ${offer.carName}`}
                    className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#F5F1EC] text-start focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C86A2B]"
                  >
                    <img
                      src={offer.image}
                      alt={offer.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.035]"
                    />
                  </button>

                  {/* Open editorial body — zero nested gray rectangles */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div className="min-w-0">
                      <h3 className="text-[19px] font-extrabold leading-snug text-[#0A0A0A]">
                        {offer.carName}
                      </h3>
                      <p className="mt-1 text-[12.5px] font-semibold text-[#756A61]">
                        {offer.carModel}
                      </p>
                      <p className="mt-3 text-[13.5px] leading-[1.8] text-[#4A433D]">
                        {offer.shortDesc}
                      </p>
                    </div>

                    <div className="mt-5">
                      {/* Open hairline price row */}
                      <div className="border-t-2 border-[#0A0A0A]/12 pt-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <div className="flex items-baseline gap-1.5">
                            <span
                              dir="ltr"
                              className="text-[24px] font-extrabold leading-none tabular-nums text-[#0A0A0A]"
                            >
                              {offer.discountedPrice}
                            </span>
                            <span className="text-[12px] font-bold text-[#4A433D]">
                              {t.currencyLabel} {offer.priceUnit}
                            </span>
                          </div>

                          {offer.originalPrice && (
                            <span
                              dir="ltr"
                              className="text-[13.5px] font-semibold tabular-nums text-[#756A61] line-through"
                            >
                              {offer.originalPrice} {t.currencyLabel}
                            </span>
                          )}
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[12px] text-[#756A61]">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#4A433D]">
                            <Clock className="h-3.5 w-3.5 shrink-0 text-[#0A0A0A]" strokeWidth={2.2} />
                            {offer.duration}
                          </span>
                          {offer.validUntil && (
                            <span className="inline-flex items-center gap-1 font-medium">
                              <Calendar className="h-3.5 w-3.5 shrink-0 text-[#B4561C]" strokeWidth={2.2} />
                              {offer.validUntil}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Dual bold actions */}
                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleBookOffer(offer)}
                          className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#0A0A0A]/80 px-4 py-2 text-[13.5px] font-extrabold text-[#0A0A0A] transition-transform duration-150 hover:brightness-95 active:scale-[0.985] sm:whitespace-nowrap"
                          style={COPPER_BUTTON_STYLE}
                        >
                          <span>{isArabic ? 'احجز العرض' : 'Book Offer'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => openOfferDetails(offer.id)}
                          className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#0A0A0A] bg-white px-4 py-2 text-[13.5px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-white active:scale-[0.985] sm:whitespace-nowrap"
                        >
                          <span>{isArabic ? 'التفاصيل' : 'Details'}</span>
                          <DirectionalArrow className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border-2 border-[#0A0A0A]/14 bg-white p-8 text-center sm:p-10">
              <p className="text-[17px] font-bold text-[#0A0A0A]">{t.categories.emptyTitle}</p>
              <p className="mt-1.5 text-[14px] text-[#4A433D]">{t.categories.emptyDesc}</p>
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border-2 border-[#0A0A0A] bg-white px-5 py-2 text-[14px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white"
              >
                {t.categories.resetCta}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. REPOSITIONED FLAGSHIP MONTHLY SPOTLIGHT — Pure white inverted split (NO black card) */}
      {featuredOffer && activeCategory === 'all' && (
        <section
          id="featured-offer-section"
          className="px-4 pb-12 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16"
        >
          <div className="mx-auto max-w-[1240px] border-t-2 border-[#0A0A0A]/20 pt-10 sm:pt-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[12.5px] font-bold text-[#A84E17]">{t.featured.kicker}</p>
              {typeof featuredOffer.discountPercent === 'number' && (
                <span
                  dir="ltr"
                  className="text-[13px] font-extrabold tabular-nums text-[#DC2626]"
                >
                  -{featuredOffer.discountPercent}% · {featuredOffer.badge}
                </span>
              )}
            </div>

            <article className="group grid grid-cols-1 overflow-hidden rounded-3xl border-2 border-[#0A0A0A]/18 bg-white transition-colors duration-200 hover:border-[#C86A2B] lg:grid-cols-12">
              {/* Editorial summary on START side (inverted vs typical layouts) */}
              <div className="order-2 flex flex-col justify-between p-5 sm:p-7 lg:order-1 lg:col-span-6 lg:p-9">
                <div>
                  <h2 className="text-[24px] font-extrabold leading-snug text-[#0A0A0A] sm:text-[30px]">
                    {featuredOffer.carName}
                  </h2>
                  <p className="mt-1.5 text-[14px] font-semibold text-[#756A61]">
                    {featuredOffer.title}
                  </p>
                  <p className="mt-3.5 max-w-[48ch] text-[14.5px] leading-[1.85] text-[#4A433D] sm:text-[15.5px]">
                    {featuredOffer.shortDesc}
                  </p>

                  {/* Hairline-divided price summary */}
                  <div className="mt-6 grid grid-cols-2 gap-4 border-t-2 border-b-2 border-[#0A0A0A]/12 py-4">
                    <div>
                      <span className="block text-[11.5px] font-bold text-[#A84E17]">
                        {t.featured.discountedLabel}
                      </span>
                      <div className="mt-1 flex flex-wrap items-baseline gap-1">
                        <span
                          dir="ltr"
                          className="text-[26px] font-extrabold leading-none tabular-nums text-[#0A0A0A] sm:text-[30px]"
                        >
                          {featuredOffer.discountedPrice}
                        </span>
                        <span className="text-[12.5px] font-bold text-[#4A433D]">
                          {t.currencyLabel} {featuredOffer.priceUnit}
                        </span>
                      </div>
                    </div>

                    <div className="border-s-2 border-[#0A0A0A]/10 ps-4">
                      <span className="block text-[11.5px] font-medium text-[#756A61]">
                        {t.featured.originalLabel}
                      </span>
                      {featuredOffer.originalPrice && (
                        <span
                          dir="ltr"
                          className="mt-1 block text-[16px] font-bold tabular-nums text-[#756A61] line-through"
                        >
                          {featuredOffer.originalPrice} {t.currencyLabel}
                        </span>
                      )}
                      <span className="mt-1 block text-[12px] font-semibold text-[#4A433D]">
                        {featuredOffer.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleBookOffer(featuredOffer)}
                    className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A]/80 px-5 py-2.5 text-[14.5px] font-extrabold text-[#0A0A0A] transition-transform duration-150 hover:brightness-95 active:scale-[0.985] sm:whitespace-nowrap"
                    style={COPPER_BUTTON_STYLE}
                  >
                    <span>{t.featured.cta}</span>
                    <DirectionalArrow className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                  </button>

                  <button
                    type="button"
                    onClick={() => openOfferDetails(featuredOffer.id)}
                    className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-white px-5 py-2.5 text-[14.5px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-white active:scale-[0.985] sm:whitespace-nowrap"
                  >
                    <span>{t.featured.detailsCta}</span>
                  </button>
                </div>
              </div>

              {/* Clean full-bleed car photo on END side */}
              <div className="relative order-1 aspect-[16/10] w-full overflow-hidden bg-[#F5F1EC] lg:order-2 lg:col-span-6 lg:aspect-auto lg:min-h-[380px]">
                <img
                  src={featuredOffer.image}
                  alt={featuredOffer.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            </article>

            {/* Quiet confirmation note at the bottom of the catalog */}
            <p className="mt-6 flex items-start gap-2 text-[12px] font-medium leading-relaxed text-[#756A61] sm:items-center sm:text-[12.5px]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B4561C] sm:mt-0" strokeWidth={2.2} />
              <span>{t.previewBanner}</span>
            </p>
          </div>
        </section>
      )}

      {/* 4. RE-ARCHITECTED OFFER DETAILS MODAL — ZERO black cards, ZERO overlay photo arrows, sleek inset scrollbars */}
      {selectedOffer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="offer-details-heading"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0A0A0A]/55 p-3 backdrop-blur-sm sm:p-5 lg:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeOfferDetails();
          }}
        >
          <div className="flex max-h-[92dvh] w-full max-w-[940px] flex-col overflow-hidden rounded-[24px] border-2 border-[#0A0A0A]/18 bg-white shadow-[0_32px_72px_-20px_rgba(10,10,10,0.45)]">
            {/* Clean Top Bar — Back button + subtle offer index */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b-2 border-[#0A0A0A]/12 bg-white px-4 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={closeOfferDetails}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-white px-4 py-1.5 text-[14px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white active:scale-[0.98]"
              >
                {isArabic ? (
                  <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.4} />
                ) : (
                  <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2.4} />
                )}
                <span>{t.details.backLabel}</span>
              </button>

              <div className="flex items-center gap-2 text-[12px] font-bold">
                <span dir="ltr" className="tabular-nums text-[#0A0A0A]/45">
                  {String(selectedOfferIndex).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-[#0A0A0A]/20">
                  /
                </span>
                <span className="text-[#A84E17]">{selectedOffer.categoryLabel}</span>
              </div>
            </div>

            {/* Inner scroll area with sleek inset copper vertical scrollbar */}
            <div className="px-1 sm:px-2 flex-1 min-h-0 flex flex-col">
              <div className="montalaq-modal-vscroll flex-1 overflow-y-auto px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
                {/* 4.1 Editorial Header FIRST */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-bold">
                      <span className="text-[#A84E17]">{selectedOffer.badge}</span>
                      <span aria-hidden="true" className="text-[#0A0A0A]/25">
                        •
                      </span>
                      <span className="text-[#756A61]">{selectedOffer.carModel}</span>
                    </div>

                    <h2
                      id="offer-details-heading"
                      className="mt-2 text-[24px] font-extrabold leading-tight text-[#0A0A0A] sm:text-[30px]"
                    >
                      {selectedOffer.carName}
                    </h2>
                    <p className="mt-1 text-[14px] font-semibold text-[#756A61]">
                      {selectedOffer.title}
                    </p>
                  </div>

                  {typeof selectedOffer.discountPercent === 'number' && (
                    <span
                      dir="ltr"
                      className="inline-flex w-fit shrink-0 items-center rounded-lg border-2 border-[#DC2626]/25 bg-[#DC2626]/8 px-3 py-1 text-[14px] font-extrabold tabular-nums text-[#DC2626]"
                    >
                      -{selectedOffer.discountPercent}%
                    </span>
                  )}
                </div>

                {/* 4.2 Unobstructed Hero Photo Gallery — ZERO prev/next arrows overlaid on photo */}
                <div className="mt-6">
                  <div className="overflow-hidden rounded-2xl border-2 border-[#0A0A0A]/14 bg-[#F5F1EC]">
                    <div className="relative aspect-[16/9] max-h-[420px] w-full overflow-hidden">
                      {activePhoto && (
                        <img
                          src={activePhoto.src}
                          alt={activePhoto.alt}
                          className="h-full w-full object-cover object-center transition-opacity duration-200"
                        />
                      )}
                    </div>
                  </div>

                  {/* Photo meta + zoom action cleanly BELOW the image */}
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
                                key={`${selectedOffer.id}-thumb-${idx}`}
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

                {/* 4.3 Pricing & Booking Strip — Pure light warm tint, ZERO black card */}
                <div className="mt-7 rounded-2xl border-2 border-[#C86A2B]/40 bg-[#FAF7F2] p-5 sm:p-6">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
                      <div>
                        <span className="block text-[11.5px] font-bold text-[#A84E17]">
                          {t.details.currentPriceLabel}
                        </span>
                        <div className="mt-1 flex items-baseline gap-1.5">
                          <span
                            dir="ltr"
                            className="text-[28px] font-extrabold leading-none tabular-nums text-[#0A0A0A] sm:text-[32px]"
                          >
                            {selectedOffer.discountedPrice}
                          </span>
                          <span className="text-[13px] font-bold text-[#4A433D]">
                            {t.currencyLabel} {selectedOffer.priceUnit}
                          </span>
                        </div>
                      </div>

                      {selectedOffer.originalPrice && (
                        <div>
                          <span className="block text-[11.5px] font-medium text-[#756A61]">
                            {t.details.previousPriceLabel}
                          </span>
                          <span
                            dir="ltr"
                            className="mt-1 block text-[15px] font-bold tabular-nums text-[#756A61] line-through"
                          >
                            {selectedOffer.originalPrice} {t.currencyLabel}
                          </span>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t-2 border-[#0A0A0A]/10 pt-3 text-[12.5px] text-[#4A433D] sm:border-t-0 sm:border-s-2 sm:pt-0 sm:ps-5">
                        <span className="inline-flex items-center gap-1.5 font-bold">
                          <Clock className="h-4 w-4 text-[#0A0A0A]" strokeWidth={2.2} />
                          {selectedOffer.duration}
                        </span>
                        {selectedOffer.validUntil && (
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#756A61]">
                            <Calendar className="h-4 w-4 text-[#B4561C]" strokeWidth={2.2} />
                            {selectedOffer.validUntil}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBookOffer(selectedOffer)}
                      className="inline-flex min-h-[48px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A]/85 px-7 py-3 text-[15px] font-extrabold text-[#0A0A0A] transition-transform duration-150 hover:brightness-95 active:scale-[0.985] lg:w-auto sm:whitespace-nowrap"
                      style={COPPER_BUTTON_STYLE}
                    >
                      <span>{t.details.bookCta}</span>
                      <DirectionalArrow className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                    </button>
                  </div>
                </div>

                {/* 4.4 Overview + Clean Hairline Specs Strip (no repetitive 4 nested boxes) */}
                <div className="mt-7 border-t-2 border-[#0A0A0A]/15 pt-6">
                  <h3 className="text-[16px] font-extrabold text-[#0A0A0A]">
                    {t.details.aboutTitle}
                  </h3>
                  <p className="mt-2.5 max-w-[70ch] text-[14.5px] leading-[1.9] text-[#4A433D]">
                    {selectedOffer.fullDesc}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t-2 border-[#0A0A0A]/10 pt-5 sm:grid-cols-4">
                    {selectedOffer.specs.map((spec) => (
                      <div key={spec.label}>
                        <dt className="text-[11.5px] font-semibold text-[#756A61]">
                          {spec.label}
                        </dt>
                        <dd className="mt-1 text-[14px] font-extrabold text-[#0A0A0A]">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* 4.5 Two-column editorial split — Services & Terms */}
                <div className="mt-7 grid grid-cols-1 gap-7 border-t-2 border-[#0A0A0A]/15 pt-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-[16px] font-extrabold text-[#0A0A0A]">
                      {t.details.includedTitle}
                    </h3>
                    <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#4A433D]">
                      {selectedOffer.includedServices.map((svc) => (
                        <li key={svc} className="flex items-start gap-2.5">
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-[#B4561C]"
                            strokeWidth={2.6}
                          />
                          <span>{svc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t-2 border-[#0A0A0A]/10 pt-6 md:border-t-0 md:border-s-2 md:pt-0 md:ps-7">
                    <h3 className="text-[16px] font-extrabold text-[#0A0A0A]">
                      {t.details.termsTitle}
                    </h3>
                    <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#4A433D]">
                      {selectedOffer.terms.map((term) => (
                        <li key={term} className="flex items-start gap-2.5">
                          <ShieldCheck
                            className="mt-1 h-4 w-4 shrink-0 text-[#0A0A0A]"
                            strokeWidth={2.2}
                          />
                          <span>{term}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Quiet bottom confirmation note */}
                <p className="mt-7 flex items-start gap-2 border-t-2 border-[#0A0A0A]/10 pt-4 text-[12px] font-medium text-[#756A61] sm:items-center">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B4561C] sm:mt-0" strokeWidth={2.2} />
                  <span>{t.details.previewNote}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. FULL-SCREEN PHOTO ZOOM LIGHTBOX */}
      {selectedOffer && isZoomOpen && activePhoto && (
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
              className="max-h-[78dvh] max-w-[92vw] rounded-2xl border-[6px] border-white bg-white object-contain shadow-[0_26px_70px_-14px_rgba(0,0,0,0.45)] select-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default OffersPage;

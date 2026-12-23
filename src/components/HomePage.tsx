import {
  ArrowLeft,
  ArrowRight,
  CarFront,
  ExternalLink,
  MapPin,
} from 'lucide-react';
import {
  BRAND_GOOGLE_MAPS_URL,
  HOME_CONTENT,
  type HomeLang,
} from '../data/homeContent';
import type { CarCategory } from '../data/carsContent';

export interface QuickBookPayload {
  branch: 'al-rehab' | 'palestine-st';
  pickupDate: string;
  returnDate: string;
  category: CarCategory;
}

export interface HomePageProps {
  lang: HomeLang;
  onOpenBooking: (preset?: Partial<QuickBookPayload>) => void;
  onNavigateCars: () => void;
  onNavigateOffers: () => void;
  onNavigateContact: () => void;
}

export function HomePage({
  lang,
  onOpenBooking,
  onNavigateCars,
}: HomePageProps) {
  const t = HOME_CONTENT[lang];
  const isArabic = lang === 'ar';
  const DirectionalArrow = isArabic ? ArrowLeft : ArrowRight;

  return (
    <div
      id="home-page"
      dir={t.dir}
      className="w-full overflow-x-clip bg-white text-[#0A0A0A]"
      style={{
        fontFamily: isArabic
          ? '"Cairo", system-ui, -apple-system, sans-serif'
          : '"Inter", system-ui, -apple-system, sans-serif',
      }}
    >
      {/* 1. ARCHITECTURAL TYPOGRAPHIC HERO (Pure White, Zero Photos) */}
      <section className="relative bg-white px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-22 lg:pb-24">
        {/* Subtle copper ambient warmth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[340px] max-w-[960px] opacity-40"
          style={{
            background:
              'radial-gradient(ellipse 62% 52% at 50% 0%, rgba(227,138,75,0.16) 0%, rgba(255,255,255,0) 74%)',
          }}
        />

        <div className="relative mx-auto flex max-w-[840px] flex-col items-center text-center">
          <span
            aria-hidden="true"
            className="mb-5 h-[2px] w-12 rounded-full bg-[#C86A2B]"
          />

          <p className="text-[12.5px] font-bold tracking-wide text-[#A84E17] sm:text-[13.5px]">
            {t.hero.kicker}
          </p>

          <h1
            className="mt-4 font-black tracking-tight text-[#0A0A0A]"
            style={{
              fontSize: 'clamp(2.1rem, 5vw, 4.15rem)',
              lineHeight: isArabic ? 1.24 : 1.08,
              textWrap: 'balance',
            }}
          >
            <span className="block">{t.hero.titleLine1}</span>
            <span className="mt-1.5 block bg-gradient-to-l from-[#A84E17] via-[#C86A2B] to-[#E38A4B] bg-clip-text text-transparent">
              {t.hero.titleLine2}
            </span>
          </h1>

          <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.85] text-[#4A433D] sm:text-[16.5px]">
            {t.hero.description}
          </p>

          <div className="mt-8 flex w-full max-w-[420px] flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-[#0A0A0A]/80 px-7 py-2.5 text-[14.5px] font-extrabold text-[#0A0A0A] shadow-[0_14px_30px_-14px_rgba(200,106,43,0.65)] transition-all duration-150 hover:border-[#0A0A0A] hover:brightness-105 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
              style={{
                background:
                  'linear-gradient(135deg, #F3A86E 0%, #E38A4B 52%, #C86A2B 100%)',
              }}
            >
              <span>{t.hero.primaryCta}</span>
              <DirectionalArrow className="h-4 w-4 shrink-0" strokeWidth={2.5} />
            </button>

            <button
              type="button"
              onClick={onNavigateCars}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-[#0A0A0A] bg-white px-6 py-2.5 text-[14.5px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-white active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86A2B]"
            >
              <CarFront className="h-4 w-4 shrink-0" strokeWidth={2.1} />
              <span>{t.hero.secondaryCta}</span>
            </button>
          </div>

          <a
            href={BRAND_GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#4A433D] underline decoration-[#C86A2B]/80 decoration-2 underline-offset-4 transition-colors hover:text-[#0A0A0A] hover:decoration-[#C86A2B]"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C86A2B]" strokeWidth={2.2} />
            <span>{t.hero.mapsLinkLabel}</span>
            <ExternalLink className="h-3 w-3 shrink-0 opacity-70" strokeWidth={2} />
          </a>
        </div>
      </section>

      {/* 2. WHY AL-MONTALAQ FIRST — PURE TYPOGRAPHIC EDITORIAL SECTION */}
      <section className="bg-white px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 border-t-2 border-[#0A0A0A]/20 py-14 sm:py-18 lg:grid-cols-12 lg:gap-14 lg:py-22">
          <div className="flex flex-col justify-start lg:col-span-5">
            <p className="text-[12.5px] font-bold tracking-wide text-[#A84E17]">
              {t.why.kicker}
            </p>
            <h2
              className="mt-2 font-black tracking-tight text-[#0A0A0A]"
              style={{
                fontSize: 'clamp(1.65rem, 3vw, 2.35rem)',
                lineHeight: isArabic ? 1.3 : 1.15,
                textWrap: 'balance',
              }}
            >
              {t.why.title}
            </h2>
            <p className="mt-3 max-w-[46ch] text-[14.5px] leading-[1.85] text-[#4A433D] sm:text-[15.5px]">
              {t.why.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {t.why.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="flex flex-col border-t-2 border-[#0A0A0A]/20 py-6 sm:py-7"
              >
                <span className="text-[14px] font-black tabular-nums tracking-wider text-[#B4561C]">
                  {pillar.number}
                </span>
                <h3 className="mt-2.5 text-[17px] font-extrabold text-[#0A0A0A]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.8] text-[#4A433D] sm:text-[14px]">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 3-STEP RENTAL JOURNEY — SCULPTED OBSIDIAN STATEMENT */}
      <section className="bg-white px-4 pt-2 pb-16 sm:px-6 sm:pt-4 sm:pb-20 lg:px-8 lg:pb-24">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-3xl bg-[#0A0A0A] px-6 py-11 text-white sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -end-24 h-72 w-72 rounded-full opacity-35"
            style={{
              background:
                'radial-gradient(circle, rgba(227,138,75,0.45) 0%, rgba(10,10,10,0) 70%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(243,168,110,0.92) 50%, transparent 100%)',
            }}
          />

          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-[12.5px] font-bold tracking-wide text-[#F3A86E]">
                {t.journey.kicker}
              </p>
              <h2
                className="mt-2 font-black tracking-tight text-white"
                style={{
                  fontSize: 'clamp(1.6rem, 3vw, 2.3rem)',
                  lineHeight: isArabic ? 1.28 : 1.15,
                  textWrap: 'balance',
                }}
              >
                {t.journey.title}
              </h2>
              <p className="mt-2 text-[14.5px] leading-[1.8] text-[#D1C8BF]">
                {t.journey.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 self-start whitespace-nowrap rounded-xl border-2 border-[#FFE1C4]/85 px-6 py-2.5 text-[14px] font-extrabold text-[#0A0A0A] transition-all duration-150 hover:border-white hover:brightness-105 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3A86E] lg:self-auto"
              style={{
                background:
                  'linear-gradient(135deg, #F3A86E 0%, #E38A4B 52%, #C86A2B 100%)',
              }}
            >
              <span>{t.journey.cta}</span>
              <DirectionalArrow className="h-4 w-4 shrink-0" strokeWidth={2.5} />
            </button>
          </div>

          <div className="relative mt-9 grid grid-cols-1 divide-y-2 divide-white/22 border-t-2 border-white/25 sm:mt-10 md:grid-cols-3 md:divide-y-0 md:gap-10 md:pt-9">
            {t.journey.steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col py-6 first:pt-7 last:pb-0 md:py-0 md:first:pt-0"
              >
                <span className="text-[28px] font-black leading-none tabular-nums text-[#F3A86E]">
                  {step.number}
                </span>
                <h3 className="mt-3.5 text-[18px] font-extrabold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.8] text-[#C9C0B7]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

export default HomePage;

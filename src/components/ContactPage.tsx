import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { CONTACT_CONTENT, type ContactLang } from '../data/contactContent';

export interface ContactPageProps {
  lang: ContactLang;
  onActionNotice: (message: string) => void;
}

/** Build a ready-to-send WhatsApp chat link from a Saudi local mobile number */
function toWhatsAppUrl(saudiMobile: string, lang: ContactLang): string {
  const digits = saudiMobile.replace(/\D/g, '');
  const intl = digits.startsWith('0') ? `966${digits.slice(1)}` : digits;
  const text =
    lang === 'ar'
      ? 'السلام عليكم، أرغب في الاستفسار عن خدمات المنطلق الأول لتأجير السيارات.'
      : 'Hello, I would like to inquire about Al-Montalaq First car rental services.';
  return `https://wa.me/${intl}?text=${encodeURIComponent(text)}`;
}

/** Modern high-craft WhatsApp app badge icon (sleek emerald gradient squircle + crisp glyph) */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="waModernGrad" x1="12%" y1="6%" x2="88%" y2="96%">
          <stop offset="0%" stopColor="#3EF282" />
          <stop offset="52%" stopColor="#22C860" />
          <stop offset="100%" stopColor="#129E48" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#waModernGrad)" />
      <rect
        x="2.75"
        y="2.75"
        width="42.5"
        height="42.5"
        rx="12.25"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      <path
        fill="#FFFFFF"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24 11.2c-7.06 0-12.8 5.66-12.8 12.64 0 2.34.65 4.53 1.78 6.41l-1.56 5.66a.75.75 0 0 0 .92.93l5.86-1.52A12.9 12.9 0 0 0 24 36.48c7.06 0 12.8-5.66 12.8-12.64S31.06 11.2 24 11.2Zm0 2.65c5.58 0 10.12 4.48 10.12 9.99S29.58 33.83 24 33.83a10.2 10.2 0 0 1-5.16-1.4.8.8 0 0 0-.61-.09l-3.44.89.92-3.32a.8.8 0 0 0-.1-.64 9.86 9.86 0 0 1-1.73-5.43c0-5.51 4.54-9.99 10.12-9.99Z"
      />
      <path
        fill="#FFFFFF"
        d="M20.32 18.2c-.27-.58-.55-.59-.81-.6h-.68c-.24 0-.63.09-.96.45-.33.35-1.26 1.22-1.26 2.97s1.29 3.44 1.47 3.68c.18.24 2.49 3.94 6.14 5.37 3.03 1.19 3.65.95 4.31.89.66-.06 2.13-.86 2.43-1.69.3-.83.3-1.54.21-1.69-.09-.15-.33-.24-.69-.42-.36-.18-2.13-1.04-2.46-1.16-.33-.12-.57-.18-.81.18-.24.35-.93 1.16-1.14 1.4-.21.24-.42.27-.78.09-.36-.18-1.52-.55-2.89-1.77-1.07-.94-1.79-2.11-2-2.47-.21-.35-.02-.55.16-.73.16-.16.36-.42.54-.63.18-.21.24-.35.36-.59.12-.24.06-.45-.03-.63-.09-.18-.79-1.94-1.11-2.64Z"
      />
    </svg>
  );
}

export function ContactPage({ lang, onActionNotice }: ContactPageProps) {
  const t = CONTACT_CONTENT[lang];
  const isArabic = lang === 'ar';
  const [copiedEmail, setCopiedEmail] = useState(false);

  const whatsappUrl = toWhatsAppUrl(t.direct.whatsappCard.numberDigits, lang);

  async function handleCopyEmail() {
    const email = t.direct.emailCard.value;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopiedEmail(true);
      onActionNotice(t.direct.emailCard.copiedNotice);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      onActionNotice(email);
    }
  }

  return (
    <div
      id="contact-page"
      dir={t.dir}
      className="w-full overflow-x-clip bg-white text-[#0A0A0A]"
      style={{
        fontFamily: isArabic
          ? '"Cairo", system-ui, -apple-system, sans-serif'
          : '"Inter", system-ui, -apple-system, sans-serif',
      }}
    >
      {/* 1. ARCHITECTURAL TYPOGRAPHIC HERO (Pure White, Zero Photos, Zero Branches) */}
      <section className="relative bg-white px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[320px] max-w-[940px] opacity-40"
          style={{
            background:
              'radial-gradient(ellipse 62% 52% at 50% 0%, rgba(227,138,75,0.16) 0%, rgba(255,255,255,0) 74%)',
          }}
        />

        <div className="relative mx-auto flex max-w-[820px] flex-col items-center text-center">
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
              fontSize: 'clamp(2.1rem, 5vw, 3.85rem)',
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

          <div className="mt-8 flex w-full max-w-[440px] flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A]/80 px-5 py-2.5 text-[14.5px] font-extrabold text-[#0A0A0A] shadow-[0_14px_30px_-14px_rgba(200,106,43,0.65)] transition-all duration-150 hover:border-[#0A0A0A] hover:brightness-105 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] sm:whitespace-nowrap sm:px-7"
              style={{
                background:
                  'linear-gradient(135deg, #F3A86E 0%, #E38A4B 52%, #C86A2B 100%)',
              }}
            >
              <WhatsAppIcon className="h-5.5 w-5.5 shrink-0 drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]" />
              <span>{t.hero.whatsappCta}</span>
            </a>

            <a
              href={t.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-white active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86A2B] sm:whitespace-nowrap sm:px-6"
            >
              <MapPin className="h-4 w-4 shrink-0" strokeWidth={2.2} />
              <span>{t.hero.mapsCta}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" strokeWidth={2} />
            </a>
          </div>
        </div>
      </section>

      {/* 2. DIRECT CONTACT CHANNELS (Inset 2px Divider, Bold 2px Button Borders) */}
      <section id="direct-contact" className="bg-white px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] border-t-2 border-[#0A0A0A]/20 py-14 sm:py-18 lg:py-20">
          <div className="mb-9 max-w-2xl sm:mb-11">
            <p className="text-[12.5px] font-bold tracking-wide text-[#A84E17]">
              {t.direct.kicker}
            </p>
            <h2
              className="mt-2 font-black tracking-tight text-[#0A0A0A]"
              style={{
                fontSize: 'clamp(1.65rem, 3vw, 2.35rem)',
                lineHeight: isArabic ? 1.28 : 1.15,
                textWrap: 'balance',
              }}
            >
              {t.direct.title}
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.8] text-[#4A433D] sm:text-[15.5px]">
              {t.direct.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {/* Card 1: Landline Phone Numbers */}
            <article className="flex flex-col justify-between rounded-2xl border-2 border-[#0A0A0A]/16 bg-white p-5 transition-colors duration-150 hover:border-[#0A0A0A]/38 sm:p-6">
              <div>
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0A] text-[#F3A86E]">
                    <Phone className="h-5 w-5" strokeWidth={2.2} />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-black text-[#0A0A0A]">
                      {t.direct.phoneCard.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.7] text-[#4A433D]">
                      {t.direct.phoneCard.desc}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 divide-y-2 divide-[#0A0A0A]/12 border-t-2 border-[#0A0A0A]/15 pt-1">
                {t.direct.phoneCard.lines.map((line) => (
                  <div
                    key={line.id}
                    className="flex flex-wrap items-center justify-between gap-2.5 py-3.5"
                  >
                    <div className="min-w-0">
                      <p className="text-[11.5px] font-bold text-[#756A61]">
                        {line.label}
                      </p>
                      <p
                        dir="ltr"
                        className="mt-0.5 text-end text-[15.5px] font-black tabular-nums tracking-wide text-[#0A0A0A] sm:text-[17px] ltr:text-start"
                      >
                        {line.display}
                      </p>
                    </div>
                    <a
                      href={line.href}
                      aria-label={`${t.direct.phoneCard.callBtn} ${line.display}`}
                      className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl border-2 border-[#0A0A0A] bg-white px-3.5 text-[13px] font-extrabold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-white active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86A2B] sm:px-4"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
                      <span>{t.direct.phoneCard.callBtn}</span>
                    </a>
                  </div>
                ))}
              </div>
            </article>

            {/* Card 2: WhatsApp & Mobile */}
            <article className="flex flex-col justify-between rounded-2xl border-2 border-[#0A0A0A]/16 bg-white p-5 transition-colors duration-150 hover:border-[#C86A2B] sm:p-6">
              <div>
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[13px] shadow-[0_10px_22px_-10px_rgba(18,158,72,0.75)]">
                    <WhatsAppIcon className="h-12 w-12" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-black text-[#0A0A0A]">
                      {t.direct.whatsappCard.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.7] text-[#4A433D]">
                      {t.direct.whatsappCard.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t-2 border-[#0A0A0A]/15 pt-4">
                  <p className="text-[11.5px] font-bold text-[#756A61]">
                    {isArabic ? 'الرقم المباشر' : 'Direct Number'}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-1 text-end text-[21px] font-black tabular-nums tracking-wider text-[#0A0A0A] sm:text-[22px] ltr:text-start"
                  >
                    {t.direct.whatsappCard.numberDisplay}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A]/80 px-4 text-[13.5px] font-extrabold text-[#0A0A0A] transition-all duration-150 hover:border-[#0A0A0A] hover:brightness-105 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                  style={{
                    background:
                      'linear-gradient(135deg, #F3A86E 0%, #E38A4B 52%, #C86A2B 100%)',
                  }}
                >
                  <WhatsAppIcon className="h-5.5 w-5.5 shrink-0 drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]" />
                  <span>{t.direct.whatsappCard.chatCta}</span>
                </a>

                <a
                  href={`tel:${t.direct.whatsappCard.numberDigits}`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-white px-4 text-[13.5px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-white active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86A2B]"
                >
                  <Phone className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                  <span>{t.direct.whatsappCard.callMobileCta}</span>
                </a>
              </div>
            </article>

            {/* Card 3: Official Email */}
            <article className="flex flex-col justify-between rounded-2xl border-2 border-[#0A0A0A]/16 bg-white p-5 transition-colors duration-150 hover:border-[#0A0A0A]/38 sm:p-6 md:col-span-2 lg:col-span-1">
              <div>
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0A] text-[#F3A86E]">
                    <Mail className="h-5 w-5" strokeWidth={2.2} />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-black text-[#0A0A0A]">
                      {t.direct.emailCard.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.7] text-[#4A433D]">
                      {t.direct.emailCard.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t-2 border-[#0A0A0A]/15 pt-4">
                  <p className="text-[11.5px] font-bold text-[#756A61]">
                    {isArabic ? 'البريد الرسمي' : 'Official Email'}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-1 break-all text-end text-[16.5px] font-black text-[#0A0A0A] sm:text-[17.5px] ltr:text-start"
                  >
                    {t.direct.emailCard.value}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={`mailto:${t.direct.emailCard.value}`}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-[#0A0A0A] px-4 text-[13.5px] font-extrabold text-white transition-colors duration-150 hover:bg-[#1E1A16] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86A2B]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#F3A86E]" strokeWidth={2.2} />
                  <span>{t.direct.emailCard.sendCta}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-white px-4 text-[13.5px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#FAF5EF] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86A2B]"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 shrink-0 text-[#A84E17]" strokeWidth={2.5} />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                  )}
                  <span>
                    {copiedEmail
                      ? isArabic
                        ? 'تم النسخ'
                        : 'Copied'
                      : t.direct.emailCard.copyCta}
                  </span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. RIYADH LOCATION — OPEN WHITE SECTION (Matching Page Rhythm, Inset 2px Divider) */}
      <section className="bg-white px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1240px] border-t-2 border-[#0A0A0A]/20 py-14 sm:py-18 lg:py-20">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:gap-5">
              <div className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border-2 border-[#0A0A0A] bg-[#0A0A0A] text-[#F3A86E]">
                <Navigation className="h-5.5 w-5.5" strokeWidth={2.2} />
              </div>

              <div className="max-w-xl">
                <p className="text-[12.5px] font-bold tracking-wide text-[#A84E17]">
                  {t.location.kicker}
                </p>
                <h2
                  className="mt-1.5 font-black tracking-tight text-[#0A0A0A]"
                  style={{
                    fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
                    lineHeight: isArabic ? 1.28 : 1.15,
                    textWrap: 'balance',
                  }}
                >
                  {t.location.title}
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-[1.8] text-[#4A433D] sm:text-[15.5px]">
                  {t.location.subtitle}
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center lg:shrink-0">
              <a
                href={t.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A]/80 px-4 py-2.5 text-[14px] font-extrabold text-[#0A0A0A] shadow-[0_14px_30px_-14px_rgba(200,106,43,0.65)] transition-all duration-150 hover:border-[#0A0A0A] hover:brightness-105 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] sm:whitespace-nowrap sm:px-6"
                style={{
                  background:
                    'linear-gradient(135deg, #F3A86E 0%, #E38A4B 52%, #C86A2B 100%)',
                }}
              >
                <MapPin className="h-4 w-4 shrink-0" strokeWidth={2.4} />
                <span>{t.location.mapsCta}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" strokeWidth={2.2} />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl border-2 border-[#0A0A0A] bg-white px-4 py-2.5 text-[14px] font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-white active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86A2B] sm:whitespace-nowrap sm:px-5"
              >
                <WhatsAppIcon className="h-5.5 w-5.5 shrink-0" />
                <span>{t.location.whatsappQuickLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;

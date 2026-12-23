import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, Phone, Tag, Car, Home, MapPin } from 'lucide-react';

export type LanguageCode = 'ar' | 'en' | 'fr';
export type DrawerNavTab = 'home' | 'cars' | 'offers' | 'contact';

const DRAWER_LINKS: {
  id: DrawerNavTab;
  code: string;
  label: string;
  subtitle: string;
  icon: typeof Home;
}[] = [
  {
    id: 'home',
    code: '01',
    label: 'الرئيسية',
    subtitle: 'الواجهة الرئيسية والوصول السريع',
    icon: Home,
  },
  {
    id: 'cars',
    code: '02',
    label: 'أسطول السيارات',
    subtitle: 'تصفح الفئات والمقارنة والتفاصيل',
    icon: Car,
  },
  {
    id: 'offers',
    code: '03',
    label: 'العروض الخاصة',
    subtitle: 'الخصومات اليومية والأسبوعية والشهرية',
    icon: Tag,
  },
  {
    id: 'contact',
    code: '04',
    label: 'تواصل معنا',
    subtitle: 'مقر الرياض والاتصال المباشر',
    icon: Phone,
  },
];

const QUICK_MAPS_URL = 'https://maps.app.goo.gl/gW6xxMewXbiHiRUE9';
const QUICK_WHATSAPP_URL = 'https://wa.me/966509333593';
const QUICK_PHONE_HREF = 'tel:0112295707';

const DRAWER_COPPER_STYLE = {
  background: 'linear-gradient(135deg, #F3A86E 0%, #E38A4B 52%, #C86A2B 100%)',
};

/** Modern emerald gradient WhatsApp badge matching ContactPage */
function DrawerWhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="waDrawerGrad" x1="12%" y1="6%" x2="88%" y2="96%">
          <stop offset="0%" stopColor="#3EF282" />
          <stop offset="52%" stopColor="#22C860" />
          <stop offset="100%" stopColor="#129E48" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#waDrawerGrad)" />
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

export interface NavbarProps {
  activeTab?: DrawerNavTab | 'booking';
  onNavigate?: (tab: DrawerNavTab) => void;
  onBookClick?: () => void;
}

/** Clean front-facing automotive sedan silhouette matching brand reference */
function FrontCarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Side mirrors */}
      <path
        d="M5.5 13.5C4.2 13.5 3.3 14.2 3.3 15.2C3.3 16.1 4.1 16.7 5.2 16.7H8.2L7.5 13.5H5.5Z"
        fill="currentColor"
      />
      <path
        d="M42.5 13.5C43.8 13.5 44.7 14.2 44.7 15.2C44.7 16.1 43.9 16.7 42.8 16.7H39.8L40.5 13.5H42.5Z"
        fill="currentColor"
      />
      {/* Main body + cabin + bumper */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.6 4.4C13.6 2.8 15.3 2 17.5 2H30.5C32.7 2 34.4 2.8 35.4 4.4L39.2 11.4C41.4 12.6 42.8 14.8 42.8 17.4V24.8C42.8 26.2 41.8 27.3 40.4 27.5V29.8C40.4 31.1 39.3 32 37.9 32H35.2C33.8 32 32.7 31.1 32.7 29.8V28H15.3V29.8C15.3 31.1 14.2 32 12.8 32H10.1C8.7 32 7.6 31.1 7.6 29.8V27.5C6.2 27.3 5.2 26.2 5.2 24.8V17.4C5.2 14.8 6.6 12.6 8.8 11.4L12.6 4.4ZM16.8 5.2C15.9 5.2 15.1 5.7 14.6 6.5L11.4 12.2H36.6L33.4 6.5C32.9 5.7 32.1 5.2 31.2 5.2H16.8ZM9.6 18.2C9.6 17.2 10.4 16.5 11.4 16.5H15.8C16.8 16.5 17.6 17.2 17.6 18.2C17.6 19.2 16.8 20 15.8 20H11.4C10.4 20 9.6 19.2 9.6 18.2ZM32.2 16.5C31.2 16.5 30.4 17.2 30.4 18.2C30.4 19.2 31.2 20 32.2 20H36.6C37.6 20 38.4 19.2 38.4 18.2C38.4 17.2 37.6 16.5 36.6 16.5H32.2ZM19.5 22.8C19.5 22.1 20.1 21.5 20.8 21.5H27.2C27.9 21.5 28.5 22.1 28.5 22.8V24C28.5 24.7 27.9 25.3 27.2 25.3H20.8C20.1 25.3 19.5 24.7 19.5 24V22.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Signature curved ribbons reimagined in crisp white, jet obsidian, and brushed copper-orange.
 *  Always rendered at its natural 460:200 aspect ratio — never squished horizontally. */
function CurvedBrandRibbons() {
  return (
    <svg
      viewBox="0 0 460 200"
      preserveAspectRatio="xMaxYMid meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="block h-full w-auto"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cockpitWhiteJoin" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="56%" stopColor="#FCF9F6" />
          <stop offset="100%" stopColor="#F5ECE4" />
        </linearGradient>
        <linearGradient id="cockpitWarmHaze" x1="40" y1="200" x2="330" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E38A4B" stopOpacity="0.06" />
          <stop offset="48%" stopColor="#E38A4B" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F5C396" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="cockpitObsidianBand" x1="90" y1="200" x2="385" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#050505" />
          <stop offset="48%" stopColor="#1D1A17" />
          <stop offset="100%" stopColor="#0A0A0A" />
        </linearGradient>
        <linearGradient id="cockpitCopperBand" x1="170" y1="200" x2="438" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B85A1E" />
          <stop offset="30%" stopColor="#D97A3B" />
          <stop offset="68%" stopColor="#E89456" />
          <stop offset="100%" stopColor="#F7BE88" />
        </linearGradient>
      </defs>

      {/* Pure warm-pearl cutout behind the logo plaque on the right */}
      <path d="M210 200 C318 200, 344 0, 448 0 L460 0 L460 200 Z" fill="url(#cockpitWhiteJoin)" />

      {/* Outer translucent smoked-copper swooping wave */}
      <path
        d="M0 200 C112 200, 168 0, 280 0 L350 0 C268 0, 245 200, 78 200 Z"
        fill="url(#cockpitWarmHaze)"
      />

      {/* Deep Jet Obsidian signature crescent S-ribbon */}
      <path
        d="M78 200 C245 200, 268 0, 350 0 L390 0 C308 0, 290 200, 162 200 Z"
        fill="url(#cockpitObsidianBand)"
      />

      {/* Subtle luminous champagne-copper trim glint between obsidian and copper bands */}
      <path
        d="M162 200 C290 200, 308 0, 390 0 L395 0 C312 0, 294 200, 167 200 Z"
        fill="#FFE3C8"
        fillOpacity="0.82"
      />

      {/* Sculpted Brushed Copper-Orange curved ribbon */}
      <path
        d="M166 200 C294 200, 312 0, 394 0 L448 0 C344 0, 318 200, 210 200 Z"
        fill="url(#cockpitCopperBand)"
      />
    </svg>
  );
}

/** Delicate top/left edge copper-orange & champagne metallic LED reflections */
function CapsuleEdgeAccents() {
  return (
    <svg
      viewBox="0 0 1200 96"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="topCopperAccent" x1="0" y1="0" x2="520" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5C396" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#E38A4B" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#E38A4B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="topChampagneGlint" x1="360" y1="0" x2="960" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E38A4B" stopOpacity="0" />
          <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.24" />
          <stop offset="56%" stopColor="#F8D2AE" stopOpacity="0.62" />
          <stop offset="82%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bottomCopperRim" x1="120" y1="96" x2="460" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C86A2B" stopOpacity="0" />
          <stop offset="36%" stopColor="#F3A86E" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#FFE1C4" stopOpacity="1" />
          <stop offset="66%" stopColor="#E38A4B" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#C86A2B" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Left upper copper-champagne light blade tracing into the top contour */}
      <path
        d="M6 48 C6 18, 28 3, 62 2.5 L490 2.5 C360 4.5, 220 5, 72 5.5 C38 5.5, 13 20, 9 48 Z"
        fill="url(#topCopperAccent)"
      />
      {/* Top glossy glass & champagne hairline highlight across center */}
      <rect x="360" y="1" width="560" height="3" rx="1.5" fill="url(#topChampagneGlint)" />
      {/* Subtle ambient copper LED filament directly beneath the booking pill */}
      <rect x="130" y="92" width="320" height="4" rx="2" fill="url(#bottomCopperRim)" />
    </svg>
  );
}

export function Navbar({
  activeTab = 'home',
  onNavigate,
  onBookClick,
}: NavbarProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);

  // Close drawer on Escape key
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && isDrawerOpen) {
        setIsDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen]);

  // Lock body scroll and focus drawer close button when menu drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const timer = window.setTimeout(() => drawerCloseRef.current?.focus(), 60);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.clearTimeout(timer);
      };
    }
  }, [isDrawerOpen]);

  function handleBookingAction() {
    if (onBookClick) {
      onBookClick();
      return;
    }
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <>
      <header className="alsadara-nav-wrapper" dir="rtl">
        <div className="alsadara-nav-capsule">
          {/* Bottom subtle lime glow positioned under the booking button area */}
          <div className="alsadara-nav-glow" aria-hidden="true" />

          {/* Clipped decorative border rim reflections + un-squished 3-color curved bands */}
          <div className="alsadara-edge-accent" aria-hidden="true">
            {/* Solid warm-pearl backdrop behind the logo plaque extending seamlessly from the SVG */}
            <div
              className="absolute inset-y-0 right-0 w-[64px] bg-gradient-to-b from-white via-[#FCF9F6] to-[#F5ECE4] min-[430px]:w-[74px] sm:w-[96px] md:w-[116px] lg:w-[144px]"
            />

            {/* Exact 460:200 natural aspect ratio curved brand ribbons (never squished on mobile!) */}
            <div className="absolute inset-y-0 right-[60px] flex justify-end min-[430px]:right-[70px] sm:right-[92px] md:right-[112px] lg:right-[140px]">
              <CurvedBrandRibbons />
            </div>

            {/* Subtle top/left copper-orange & champagne metallic edge reflections */}
            <div className="absolute inset-0">
              <CapsuleEdgeAccents />
            </div>
          </div>

          {/* Primary Flex Layout inside the floating capsule (RTL: Right -> Left) */}
          <div className="relative z-10 flex h-full w-full items-center justify-between pr-3.5 pl-1.5 sm:pr-4 sm:pl-2.5 md:pr-5 md:pl-3 lg:pr-7 lg:pl-3.5">
            {/* A. Far Right — Al-Montalaq First Logo */}
            <a
              href="#top"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('home');
                }
              }}
              aria-label="المنطلق الأول لتأجير السيارات — Al-Montalaq First"
              className="flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E38A4B]"
            >
              {!logoError ? (
                <img
                  src="/assets/aistudio/image_38b58fb5.png"
                  alt="المنطلق الأول لتأجير السيارات — Al-Montalaq First"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-[80px] w-auto origin-center translate-x-[17%] translate-y-[7%] scale-[1.28] object-contain select-none sm:h-[86px] sm:translate-x-[10%] sm:translate-y-[6%] md:h-[98px] md:-translate-x-[2%] md:translate-y-[5.5%] lg:h-[112px] lg:-translate-x-[6%] lg:translate-y-[5%]"
                />
              ) : (
                <span className="whitespace-nowrap text-sm font-extrabold tracking-tight text-[#0A0A0A] md:text-lg">
                  المنطلق الأول
                </span>
              )}
            </a>

            {/* Controls Zone (Language Selector | Booking Button | Hamburger Menu) */}
            <nav
              aria-label="التنقل الرئيسي"
              className="flex shrink-0 items-center gap-1.5 min-[412px]:gap-2 sm:gap-3.5 md:gap-5 lg:gap-6"
            >
              {/* Booking Button — Exact Arabic Wording: احجز سيارتك */}
              <button
                type="button"
                onClick={handleBookingAction}
                aria-label="احجز سيارتك"
                className="alsadara-book-btn h-[32px] shrink-0 gap-1 px-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3A86E] min-[412px]:px-2.5 sm:h-[36px] sm:gap-2 sm:px-4 md:h-[40px] md:gap-2.5 md:px-5 lg:h-[46px] lg:min-w-[235px] lg:gap-3 lg:px-6"
              >
                <ChevronRight
                  className="hidden h-2.5 w-2.5 shrink-0 text-[#0A0A0A] min-[355px]:block sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 lg:h-4 lg:w-4"
                  strokeWidth={2.8}
                  aria-hidden="true"
                />
                <span className="hidden whitespace-nowrap text-[10.5px] font-bold leading-none tracking-tight text-[#0A0A0A] min-[355px]:inline sm:text-[12.5px] md:text-[14px] lg:text-[16.5px]">
                  احجز سيارتك
                </span>
                <span
                  className="hidden h-3.5 w-px shrink-0 bg-[#0A0A0A]/30 sm:inline-block md:h-4 lg:h-5"
                  aria-hidden="true"
                />
                <FrontCarIcon className="h-[14px] w-[19px] shrink-0 text-[#0A0A0A] sm:h-[17px] sm:w-[23px] md:h-[19px] md:w-[26px] lg:h-[23px] lg:w-[32px]" />
              </button>

              {/* D. Far Left — Circular Obsidian Dial Hamburger Button */}
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                aria-label="فتح القائمة"
                aria-expanded={isDrawerOpen}
                aria-controls="alsadara-nav-drawer"
                className="alsadara-menu-btn h-[32px] w-[32px] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3A86E] min-[412px]:h-[34px] min-[412px]:w-[34px] sm:h-[38px] sm:w-[38px] md:h-[40px] md:w-[40px] lg:h-[46px] lg:w-[46px]"
              >
                <span className="flex flex-col items-center justify-center gap-[3px] md:gap-[3.5px] lg:gap-[4px]" aria-hidden="true">
                  <span className="block h-[1.8px] w-[12px] rounded-full bg-[#F8F0E8] sm:h-[2px] sm:w-[14px] md:h-[2.2px] md:w-[16px] lg:h-[2.4px] lg:w-[19px]" />
                  <span className="block h-[1.8px] w-[12px] rounded-full bg-[#F3A86E] sm:h-[2px] sm:w-[14px] md:h-[2.2px] md:w-[16px] lg:h-[2.4px] lg:w-[19px]" />
                  <span className="block h-[1.8px] w-[12px] rounded-full bg-[#F8F0E8] sm:h-[2px] sm:w-[14px] md:h-[2.2px] md:w-[16px] lg:h-[2.4px] lg:w-[19px]" />
                </span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* RTL Slide-Out Navigation Drawer — Pure White & Brushed Copper Editorial Style */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-[100]"
          role="dialog"
          aria-modal="true"
          aria-label="قائمة التنقل"
          id="alsadara-nav-drawer"
          dir="rtl"
          style={{ fontFamily: '"Cairo", system-ui, -apple-system, sans-serif' }}
        >
          {/* Soft Frosted Backdrop */}
          <div
            className="fixed inset-0 bg-[#0A0A0A]/45 backdrop-blur-[4px] transition-opacity"
            onClick={() => {
              setIsDrawerOpen(false);
              menuButtonRef.current?.focus();
            }}
          />

          {/* Pure White Architectural Drawer Panel (anchored to left edge where menu dial sits) */}
          <aside className="fixed inset-y-0 left-0 flex w-[min(372px,92vw)] flex-col overflow-hidden border-r-2 border-[#0A0A0A]/14 bg-white shadow-[24px_0_64px_-20px_rgba(10,10,10,0.28)]">
            {/* Top Sculpted Brushed-Copper Accent Line */}
            <div
              className="h-1.5 w-full shrink-0"
              style={{
                background: 'linear-gradient(90deg, #C86A2B 0%, #F3A86E 48%, #FFE1C4 74%, #C86A2B 100%)',
              }}
              aria-hidden="true"
            />

            {/* Drawer Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b-2 border-[#0A0A0A]/10 bg-white px-4 pt-4 pb-4 sm:px-6 sm:pt-5 sm:pb-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="inline-flex h-[54px] shrink-0 items-center justify-center rounded-xl border border-[#0A0A0A]/10 bg-[#FAF7F2] px-2.5 sm:h-[60px]">
                  {!logoError ? (
                    <img
                      src="/assets/aistudio/image_38b58fb5.png"
                      alt="المنطلق الأول لتأجير السيارات — Al-Montalaq First"
                      referrerPolicy="no-referrer"
                      className="h-[58px] w-auto origin-center scale-[1.2] object-contain sm:h-[64px]"
                    />
                  ) : (
                    <span className="text-[14px] font-black text-[#0A0A0A]">المنطلق الأول</span>
                  )}
                </div>
                <div className="min-w-0">
                  <span className="block truncate text-[11px] font-extrabold text-[#A84E17]">
                    المنطلق الأول · الرياض
                  </span>
                  <span className="block truncate text-[15px] font-black text-[#0A0A0A]">
                    القائمة الرئيسية
                  </span>
                </div>
              </div>

              <button
                ref={drawerCloseRef}
                type="button"
                onClick={() => {
                  setIsDrawerOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label="إغلاق القائمة"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-[#0A0A0A]/18 bg-white text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86A2B]"
              >
                <X className="h-5 w-5" strokeWidth={2.4} />
              </button>
            </div>

            {/* Scrollable Editorial Body with Sculpted Copper Scrollbar */}
            <div className="montalaq-modal-vscroll flex-1 overflow-y-auto px-4 py-5 sm:px-6">
              <div className="mb-3 flex items-center gap-2 text-[11px] font-extrabold text-[#756A61]">
                <span className="h-[2px] w-5 bg-[#C86A2B]" aria-hidden="true" />
                <span>تصفح الأقسام</span>
              </div>

              <nav aria-label="أقسام الموقع">
                <ul className="space-y-2">
                  {DRAWER_LINKS.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setIsDrawerOpen(false);
                            onNavigate?.(item.id);
                          }}
                          aria-current={isActive ? 'page' : undefined}
                          className={`group flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 p-3 text-start transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86A2B] sm:p-3.5 ${
                            isActive
                              ? 'border-[#C86A2B] bg-[#FAF7F2] shadow-[0_10px_24px_-16px_rgba(200,106,43,0.45)]'
                              : 'border-[#0A0A0A]/10 bg-white hover:border-[#0A0A0A]/35 hover:bg-[#FAF7F2]/65'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 transition-colors ${
                                isActive
                                  ? 'border-[#0A0A0A]/80 text-[#0A0A0A]'
                                  : 'border-[#0A0A0A]/12 bg-[#FAF7F2] text-[#B4561C] group-hover:border-[#C86A2B]/60'
                              }`}
                              style={isActive ? DRAWER_COPPER_STYLE : undefined}
                            >
                              <Icon className="h-5 w-5" strokeWidth={2.2} />
                            </span>

                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`text-[10.5px] font-black tabular-nums ${
                                    isActive ? 'text-[#A84E17]' : 'text-[#756A61]'
                                  }`}
                                >
                                  {item.code}
                                </span>
                                <span className="truncate text-[14.5px] font-black text-[#0A0A0A] sm:text-[15px]">
                                  {item.label}
                                </span>
                              </div>
                              <span className="mt-0.5 block truncate text-[11.5px] font-semibold text-[#756A61]">
                                {item.subtitle}
                              </span>
                            </div>
                          </div>

                          <ChevronLeft
                            className={`h-4 w-4 shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5 ${
                              isActive ? 'text-[#A84E17]' : 'text-[#756A61]/70 group-hover:text-[#0A0A0A]'
                            }`}
                            strokeWidth={2.5}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Compact Riyadh Direct Concierge Card */}
              <div className="mt-6 rounded-2xl border-2 border-[#0A0A0A]/10 bg-[#FAF7F2] p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#B4561C]" strokeWidth={2.4} />
                    <span className="truncate text-[12.5px] font-black text-[#0A0A0A]">
                      خدمة العملاء · الرياض
                    </span>
                  </div>
                  <span dir="ltr" className="shrink-0 text-[11.5px] font-extrabold tabular-nums text-[#A84E17]">
                    0509333593
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  <a
                    href={QUICK_WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl border-2 border-[#16A34A]/30 bg-white px-2 text-[11.5px] font-extrabold text-[#15803D] transition-colors hover:border-[#16A34A] hover:bg-[#F0FDF4]"
                  >
                    <DrawerWhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>واتساب</span>
                  </a>
                  <a
                    href={QUICK_PHONE_HREF}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl border-2 border-[#0A0A0A]/16 bg-white px-2 text-[11.5px] font-extrabold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#B4561C]" />
                    <span>اتصال</span>
                  </a>
                  <a
                    href={QUICK_MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl border-2 border-[#0A0A0A]/16 bg-white px-2 text-[11.5px] font-extrabold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B4561C]" />
                    <span>الموقع</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Sticky Light Footer with Signature Copper Booking CTA */}
            <div className="shrink-0 border-t-2 border-[#0A0A0A]/12 bg-[#FAF7F2] px-4 py-4 sm:px-6 sm:py-5">
              <button
                type="button"
                onClick={() => {
                  setIsDrawerOpen(false);
                  handleBookingAction();
                }}
                className="flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border-2 border-[#0A0A0A]/85 px-5 text-[#0A0A0A] transition-transform hover:brightness-[1.03] active:scale-[0.985]"
                style={DRAWER_COPPER_STYLE}
              >
                <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.8} />
                <span className="whitespace-nowrap text-[15px] font-black">احجز سيارتك الآن</span>
                <span className="h-4 w-px bg-[#0A0A0A]/30" aria-hidden="true" />
                <FrontCarIcon className="h-[20px] w-[28px] shrink-0 text-[#0A0A0A]" />
              </button>

              <p className="mt-3 text-center text-[11px] font-bold text-[#756A61]">
                المنطلق الأول لتأجير السيارات · الرياض · © 2027
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

export default Navbar;

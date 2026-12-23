import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export type BottomNavTab = 'home' | 'cars' | 'offers' | 'contact' | 'booking';

export interface BottomNavbarProps {
  activeTab?: BottomNavTab;
  onTabChange?: (tab: BottomNavTab) => void;
  onBookNowClick?: () => void;
}

/** Solid deep-navy Home silhouette matching reference artwork */
function HomeSolidIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14 2.8C13.3 2.8 12.65 3.07 12.16 3.55L3.1 12.45C2.55 12.99 2.93 13.92 3.7 13.92H5.6V23.2C5.6 24.42 6.58 25.4 7.8 25.4H20.2C21.42 25.4 22.4 24.42 22.4 23.2V13.92H24.3C25.07 13.92 25.45 12.99 24.9 12.45L15.84 3.55C15.35 3.07 14.7 2.8 14 2.8ZM11.3 23.8V17.9C11.3 16.68 12.28 15.7 13.5 15.7H14.5C15.72 15.7 16.7 16.68 16.7 17.9V23.8H11.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Crisp front-facing sedan silhouette matching reference artwork */
function FrontCarSolidIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 34" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        d="M5.5 13.5C4.2 13.5 3.3 14.2 3.3 15.2C3.3 16.1 4.1 16.7 5.2 16.7H8.2L7.5 13.5H5.5Z"
        fill="currentColor"
      />
      <path
        d="M42.5 13.5C43.8 13.5 44.7 14.2 44.7 15.2C44.7 16.1 43.9 16.7 42.8 16.7H39.8L40.5 13.5H42.5Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.6 4.4C13.6 2.8 15.3 2 17.5 2H30.5C32.7 2 34.4 2.8 35.4 4.4L39.2 11.4C41.4 12.6 42.8 14.8 42.8 17.4V24.8C42.8 26.2 41.8 27.3 40.4 27.5V29.8C40.4 31.1 39.3 32 37.9 32H35.2C33.8 32 32.7 31.1 32.7 29.8V28H15.3V29.8C15.3 31.1 14.2 32 12.8 32H10.1C8.7 32 7.6 31.1 7.6 29.8V27.5C6.2 27.3 5.2 26.2 5.2 24.8V17.4C5.2 14.8 6.6 12.6 8.8 11.4L12.6 4.4ZM16.8 5.2C15.9 5.2 15.1 5.7 14.6 6.5L11.4 12.2H36.6L33.4 6.5C32.9 5.7 32.1 5.2 31.2 5.2H16.8ZM9.6 18.2C9.6 17.2 10.4 16.5 11.4 16.5H15.8C16.8 16.5 17.6 17.2 17.6 18.2C17.6 19.2 16.8 20 15.8 20H11.4C10.4 20 9.6 19.2 9.6 18.2ZM32.2 16.5C31.2 16.5 30.4 17.2 30.4 18.2C30.4 19.2 31.2 20 32.2 20H36.6C37.6 20 38.4 19.2 38.4 18.2C38.4 17.2 37.6 16.5 36.6 16.5H32.2ZM19.5 22.8C19.5 22.1 20.1 21.5 20.8 21.5H27.2C27.9 21.5 28.5 22.1 28.5 22.8V24C28.5 24.7 27.9 25.3 27.2 25.3H20.8C20.1 25.3 19.5 24.7 19.5 24V22.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Solid deep-navy Gift box silhouette matching reference artwork */
function GiftSolidIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Top bow loops */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9.6 2.8C7.6 2.8 6.1 4.2 6.1 6C6.1 7.2 6.8 8.2 7.8 8.7H13.1V6.8C12.7 4.4 11.4 2.8 9.6 2.8ZM9.6 5.1C10.4 5.1 11 5.7 11.2 6.9H8.8C8.5 6.7 8.4 6.4 8.4 6C8.4 5.5 8.9 5.1 9.6 5.1Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18.4 2.8C16.6 2.8 15.3 4.4 14.9 6.8V8.7H20.2C21.2 8.2 21.9 7.2 21.9 6C21.9 4.2 20.4 2.8 18.4 2.8ZM19.2 6.9H16.8C17 5.7 17.6 5.1 18.4 5.1C19.1 5.1 19.6 5.5 19.6 6C19.6 6.4 19.5 6.7 19.2 6.9Z"
        fill="currentColor"
      />
      {/* Lid left & right */}
      <rect x="3.5" y="9" width="9.3" height="4.4" rx="1.2" fill="currentColor" />
      <rect x="15.2" y="9" width="9.3" height="4.4" rx="1.2" fill="currentColor" />
      {/* Box body left & right */}
      <path d="M5 15.1H12.8V25.2H7C5.9 25.2 5 24.3 5 23.2V15.1Z" fill="currentColor" />
      <path d="M15.2 15.1H23V23.2C23 24.3 22.1 25.2 21 25.2H15.2V15.1Z" fill="currentColor" />
    </svg>
  );
}

/** Solid deep-navy Headset / Support silhouette matching reference artwork */
function HeadsetSolidIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Headband arc */}
      <path
        d="M5.4 14.5C5.4 9.5 9.25 5.4 14 5.4C18.75 5.4 22.6 9.5 22.6 14.5"
        stroke="currentColor"
        strokeWidth="2.9"
        strokeLinecap="round"
      />
      {/* Left earcup */}
      <rect x="3" y="12.6" width="4.4" height="7.8" rx="2.2" fill="currentColor" />
      {/* Right earcup */}
      <rect x="20.6" y="12.6" width="4.4" height="7.8" rx="2.2" fill="currentColor" />
      {/* Boom mic curving toward center chin */}
      <path
        d="M22.2 19.6C21.5 22.1 19.3 23.6 16.4 23.8"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <rect x="12.3" y="21.9" width="5.2" height="3.2" rx="1.6" fill="currentColor" />
    </svg>
  );
}

/** Delicate ambient copper LED light sweeps matching the dark obsidian cockpit style */
function BottomRimAccents() {
  return (
    <svg
      viewBox="0 0 1200 72"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="btmObsidianSweepLeft" x1="0" y1="36" x2="260" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5C396" stopOpacity="0.92" />
          <stop offset="48%" stopColor="#E38A4B" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#E38A4B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="btmObsidianSweepRight" x1="1200" y1="36" x2="940" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5C396" stopOpacity="0.82" />
          <stop offset="48%" stopColor="#E38A4B" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#E38A4B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="btmObsidianTopSheen" x1="90" y1="0" x2="1110" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E38A4B" stopOpacity="0" />
          <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="50%" stopColor="#F8D2AE" stopOpacity="0.7" />
          <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#E38A4B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="btmObsidianCenterLed" x1="360" y1="72" x2="840" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C86A2B" stopOpacity="0" />
          <stop offset="32%" stopColor="#F3A86E" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#FFE1C4" stopOpacity="1" />
          <stop offset="68%" stopColor="#E38A4B" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#C86A2B" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Subtle warm glass sheen sweeping inside top edge */}
      <ellipse cx="600" cy="4" rx="460" ry="18" fill="rgba(255, 255, 255, 0.045)" />
      {/* Left & right sculpted copper corner light blades */}
      <path
        d="M4 38 C4 14, 24 2, 54 2 L240 2 C170 3.5, 86 4, 58 4.5 C28 5, 8 18, 6 38 Z"
        fill="url(#btmObsidianSweepLeft)"
      />
      <path
        d="M1196 38 C1196 14, 1176 2, 1146 2 L960 2 C1030 3.5, 1114 4, 1142 4.5 C1172 5, 1192 18, 1194 38 Z"
        fill="url(#btmObsidianSweepRight)"
      />
      {/* Razor-thin top metallic champagne-copper reflection */}
      <rect x="110" y="0" width="980" height="2" rx="1" fill="url(#btmObsidianTopSheen)" />
      {/* Precision ambient LED filament directly beneath احجز الآن */}
      <rect x="380" y="69" width="440" height="3" rx="1.5" fill="url(#btmObsidianCenterLed)" />
    </svg>
  );
}

export function BottomNavbar({
  activeTab: controlledTab,
  onTabChange,
  onBookNowClick,
}: BottomNavbarProps) {
  const [internalTab, setInternalTab] = useState<BottomNavTab>('home');
  const activeTab = controlledTab ?? internalTab;

  function handleSelect(tab: BottomNavTab) {
    if (controlledTab === undefined) {
      setInternalTab(tab);
    }
    onTabChange?.(tab);
  }

  return (
    <div className="alsadara-bottom-wrapper" dir="rtl">
      <nav aria-label="التنقل السفلي" className="alsadara-bottom-capsule">
        {/* Ambient lime-green glow radiating behind/below the center CTA */}
        <div className="alsadara-bottom-aura" aria-hidden="true" />
        <div className="alsadara-bottom-aura-top" aria-hidden="true" />

        {/* Subtle glossy metallic rim highlights */}
        <div className="alsadara-bottom-rim" aria-hidden="true">
          <BottomRimAccents />
        </div>

        {/* Exact RTL layout: الرئيسية | السيارات | [احجز الآن] | العروض | تواصل معنا */}
        <div className="relative z-10 flex h-full w-full items-center justify-between px-1.5 sm:px-3 md:px-4 lg:px-6">
          {/* 1. الرئيسية — Far Right */}
          <button
            type="button"
            data-active={activeTab === 'home'}
            aria-current={activeTab === 'home' ? 'page' : undefined}
            aria-label="الرئيسية"
            onClick={() => handleSelect('home')}
            className="alsadara-bottom-item flex h-[44px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-1 sm:h-[40px] sm:flex-row sm:gap-1.5 sm:px-2 md:h-[42px] md:gap-2 lg:h-[46px] lg:gap-2.5"
          >
            <HomeSolidIcon className="h-[18px] w-[18px] shrink-0 sm:h-[19px] sm:w-[19px] md:h-[21px] md:w-[21px] lg:h-[24px] lg:w-[24px]" />
            <span className="hidden whitespace-nowrap text-[9.5px] font-bold leading-none min-[360px]:inline sm:text-[12.5px] md:text-[14px] lg:text-[16px]">
              الرئيسية
            </span>
          </button>

          <span className="h-5 w-px shrink-0 bg-gradient-to-b from-transparent via-[#F3A86E]/35 to-transparent sm:h-5 md:h-6 lg:h-7" aria-hidden="true" />

          {/* 2. السيارات */}
          <button
            type="button"
            data-active={activeTab === 'cars'}
            aria-current={activeTab === 'cars' ? 'page' : undefined}
            aria-label="السيارات"
            onClick={() => handleSelect('cars')}
            className="alsadara-bottom-item flex h-[44px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-1 sm:h-[40px] sm:flex-row sm:gap-1.5 sm:px-2 md:h-[42px] md:gap-2 lg:h-[46px] lg:gap-2.5"
          >
            <FrontCarSolidIcon className="h-[15px] w-[21px] shrink-0 sm:h-[17px] sm:w-[24px] md:h-[19px] md:w-[27px] lg:h-[22px] lg:w-[31px]" />
            <span className="hidden whitespace-nowrap text-[9.5px] font-bold leading-none min-[360px]:inline sm:text-[12.5px] md:text-[14px] lg:text-[16px]">
              السيارات
            </span>
          </button>

          <span className="h-5 w-px shrink-0 bg-gradient-to-b from-transparent via-[#F3A86E]/35 to-transparent sm:h-5 md:h-6 lg:h-7" aria-hidden="true" />

          {/* 3. Center Focal CTA — Exact Arabic Wording: احجز الآن */}
          <div className="flex shrink-0 items-center justify-center px-1 sm:px-2 md:px-2.5 lg:px-3">
            <button
              type="button"
              onClick={onBookNowClick}
              aria-label="احجز الآن"
              className="alsadara-bottom-cta h-[38px] shrink-0 gap-1 px-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E38A4B] min-[400px]:gap-1.5 min-[400px]:px-3 sm:h-[40px] sm:min-w-[144px] sm:gap-2 sm:px-4 md:h-[44px] md:min-w-[172px] md:gap-2.5 md:px-5 lg:h-[48px] lg:min-w-[218px] lg:gap-3.5 lg:px-7"
            >
              <ChevronRight
                className="hidden h-3 w-3 shrink-0 text-[#0A0A0A] min-[400px]:block sm:h-3.5 sm:w-3.5 md:h-4 md:w-4 lg:h-[19px] lg:w-[19px]"
                strokeWidth={2.9}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap text-[10.5px] font-bold leading-none tracking-tight text-[#0A0A0A] min-[400px]:text-[11px] sm:text-[13.5px] md:text-[15px] lg:text-[17.5px]">
                احجز الآن
              </span>
              <FrontCarSolidIcon className="h-[14px] w-[19px] shrink-0 text-[#0A0A0A] min-[400px]:h-[15px] min-[400px]:w-[21px] sm:h-[17px] sm:w-[24px] md:h-[19px] md:w-[27px] lg:h-[22px] lg:w-[31px]" />
            </button>
          </div>

          <span className="h-5 w-px shrink-0 bg-gradient-to-b from-transparent via-[#F3A86E]/35 to-transparent sm:h-5 md:h-6 lg:h-7" aria-hidden="true" />

          {/* 4. العروض */}
          <button
            type="button"
            data-active={activeTab === 'offers'}
            aria-current={activeTab === 'offers' ? 'page' : undefined}
            aria-label="العروض"
            onClick={() => handleSelect('offers')}
            className="alsadara-bottom-item flex h-[44px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-1 sm:h-[40px] sm:flex-row sm:gap-1.5 sm:px-2 md:h-[42px] md:gap-2 lg:h-[46px] lg:gap-2.5"
          >
            <GiftSolidIcon className="h-[18px] w-[18px] shrink-0 sm:h-[19px] sm:w-[19px] md:h-[21px] md:w-[21px] lg:h-[24px] lg:w-[24px]" />
            <span className="hidden whitespace-nowrap text-[9.5px] font-bold leading-none min-[360px]:inline sm:text-[12.5px] md:text-[14px] lg:text-[16px]">
              العروض
            </span>
          </button>

          <span className="h-5 w-px shrink-0 bg-gradient-to-b from-transparent via-[#F3A86E]/35 to-transparent sm:h-5 md:h-6 lg:h-7" aria-hidden="true" />

          {/* 5. تواصل معنا — Far Left */}
          <button
            type="button"
            data-active={activeTab === 'contact'}
            aria-current={activeTab === 'contact' ? 'page' : undefined}
            aria-label="تواصل معنا"
            onClick={() => handleSelect('contact')}
            className="alsadara-bottom-item flex h-[44px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-1 sm:h-[40px] sm:flex-row sm:gap-1.5 sm:px-2 md:h-[42px] md:gap-2 lg:h-[46px] lg:gap-2.5"
          >
            <HeadsetSolidIcon className="h-[18px] w-[18px] shrink-0 sm:h-[19px] sm:w-[19px] md:h-[21px] md:w-[21px] lg:h-[24px] lg:w-[24px]" />
            <span className="hidden whitespace-nowrap text-[9.5px] font-bold leading-none min-[360px]:inline sm:text-[12.5px] md:text-[14px] lg:text-[16px]">
              تواصل معنا
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default BottomNavbar;

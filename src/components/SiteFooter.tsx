import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { BRAND_GOOGLE_MAPS_URL, HOME_CONTENT, type HomeLang } from '../data/homeContent';
import type { BottomNavTab } from './BottomNavbar';

export interface SiteFooterProps {
  lang: HomeLang;
  activeTab: BottomNavTab;
  onNavigate: (tab: BottomNavTab) => void;
}

export function SiteFooter({ lang, activeTab, onNavigate }: SiteFooterProps) {
  const t = HOME_CONTENT[lang];
  const isArabic = lang === 'ar';
  const [logoError, setLogoError] = useState(false);

  const navItems: { tab: BottomNavTab; label: string }[] = isArabic
    ? [
        { tab: 'home', label: 'الرئيسية' },
        { tab: 'cars', label: 'الأسطول' },
        { tab: 'offers', label: 'العروض' },
        { tab: 'contact', label: 'تواصل معنا' },
      ]
    : [
        { tab: 'home', label: 'Home' },
        { tab: 'cars', label: 'Fleet' },
        { tab: 'offers', label: 'Offers' },
        { tab: 'contact', label: 'Contact' },
      ];

  return (
    <footer
      dir={t.dir}
      className="bg-white px-4 pb-28 sm:px-6 sm:pb-32 lg:px-8"
      style={{
        fontFamily: isArabic
          ? '"Cairo", system-ui, -apple-system, sans-serif'
          : '"Inter", system-ui, -apple-system, sans-serif',
      }}
    >
      <div className="mx-auto flex max-w-[1240px] flex-col items-center border-t-2 border-[#0A0A0A]/25 pt-10 text-center sm:pt-12">
        {!logoError ? (
          <img
            src="/assets/aistudio/image_38b58fb5.png"
            alt={isArabic ? 'المنطلق الأول لتأجير السيارات' : 'Al-Montalaq First Car Rental'}
            referrerPolicy="no-referrer"
            onError={() => setLogoError(true)}
            className="h-[112px] w-auto origin-center translate-x-[2%] translate-y-[2.7%] object-contain select-none sm:h-[132px] lg:h-[144px]"
          />
        ) : (
          <span className="text-lg font-black text-[#0A0A0A]">
            {isArabic ? 'المنطلق الأول' : 'Al-Montalaq First'}
          </span>
        )}

        <p className="mt-3 max-w-lg text-[13.5px] leading-[1.8] text-[#4A433D]">
          {t.footer.about}
        </p>

        <nav
          aria-label={isArabic ? 'روابط سريعة' : 'Quick links'}
          className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[13px] font-bold text-[#0A0A0A]"
        >
          {navItems.map((item) => (
            <span key={item.tab} className="inline-flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate(item.tab)}
                className={`cursor-pointer transition-colors hover:text-[#A84E17] ${
                  activeTab === item.tab ? 'text-[#A84E17]' : 'text-[#0A0A0A]'
                }`}
              >
                {item.label}
              </button>
              <span aria-hidden="true" className="font-black text-[#0A0A0A]/45">
                ·
              </span>
            </span>
          ))}

          <a
            href={BRAND_GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#0A0A0A] transition-colors hover:text-[#A84E17]"
          >
            <span>{isArabic ? 'خرائط جوجل' : 'Google Maps'}</span>
            <ExternalLink className="h-3 w-3 opacity-70" strokeWidth={2.1} />
          </a>
        </nav>

        <div className="mt-6 flex w-full max-w-lg flex-col items-center gap-1 border-t-2 border-[#0A0A0A]/20 pt-4 text-[12px] font-medium text-[#756A61] sm:text-[12.5px]">
          {isArabic ? (
            <>
              <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 leading-relaxed">
                <span dir="ltr" className="font-semibold tabular-nums text-[#4A433D]">
                  © {t.footer.copyrightYear}
                </span>
                <span className="font-semibold text-[#4A433D]">
                  {t.footer.copyrightBrandAr}
                </span>
                <span aria-hidden="true" className="text-[#C8B9AB]">
                  ·
                </span>
                <span dir="ltr" className="font-medium text-[#756A61]">
                  {t.footer.copyrightBrandEn}
                </span>
              </p>
              <p className="text-[#756A61]">{t.footer.copyrightRights}</p>
            </>
          ) : (
            <p dir="ltr" className="leading-relaxed">
              ©{' '}
              <span className="font-semibold tabular-nums text-[#4A433D]">
                {t.footer.copyrightYear}
              </span>{' '}
              <span className="font-semibold text-[#4A433D]">
                {t.footer.copyrightBrandAr}
              </span>
              . {t.footer.copyrightRights}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;

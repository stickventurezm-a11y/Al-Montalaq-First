import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { BottomNavbar, type BottomNavTab } from './components/BottomNavbar';
import { ContactPage } from './components/ContactPage';
import { OffersPage } from './components/OffersPage';
import { CarsPage } from './components/CarsPage';
import { HomePage } from './components/HomePage';
import {
  BookingPage,
  type AppliedOfferPayload,
  type BookingPresetPayload,
} from './components/BookingPage';
import { LoadingScreen } from './components/LoadingScreen';
import { SiteFooter } from './components/SiteFooter';
import type { ContactLang } from './data/contactContent';
import type { OfferItem } from './data/offersContent';

export default function App() {
  const [notice, setNotice] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<BottomNavTab>('home');
  const siteLang: ContactLang = 'ar';
  const [pendingOfferId, setPendingOfferId] = useState<string | null>(null);
  const [showLoader, setShowLoader] = useState(true);
  const [bookingPreset, setBookingPreset] = useState<BookingPresetPayload | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
  }, []);

  function showBriefNotice(message: string) {
    setNotice(message);
    window.setTimeout(() => {
      setNotice((current) => (current === message ? null : current));
    }, 2800);
  }

  function scrollTopSmooth() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openBookingPage(preset?: BookingPresetPayload) {
    setBookingPreset(preset ?? null);
    setActiveTab('booking');
    scrollTopSmooth();
  }

  function handleBookClick() {
    openBookingPage();
  }

  function handleBookOffer(offer: OfferItem) {
    const appliedOffer: AppliedOfferPayload = {
      id: offer.id,
      title: offer.title,
      carName: offer.carName,
      badge: offer.badge,
      discountPercent: offer.discountPercent ?? 0,
      discountedPrice: offer.discountedPrice,
      originalPrice: offer.originalPrice,
      priceUnit: offer.priceUnit,
      image: offer.image,
      category: offer.category,
    };
    openBookingPage({
      category: 'all',
      offer: appliedOffer,
    });
  }

  function handleBottomTabChange(tab: BottomNavTab) {
    setActiveTab(tab);
    scrollTopSmooth();
  }

  return (
    <div
      id="top"
      className={`min-h-screen ${
        activeTab === 'home' ||
        activeTab === 'contact' ||
        activeTab === 'offers' ||
        activeTab === 'cars' ||
        activeTab === 'booking'
          ? 'bg-white'
          : 'bg-[#F5F7FA]'
      }`}
      dir="rtl"
    >
      <Navbar
        activeTab={activeTab}
        onNavigate={handleBottomTabChange}
        onBookClick={handleBookClick}
      />

      <main className="mt-4 sm:mt-5">
        {activeTab === 'offers' && (
          <OffersPage
            lang={siteLang}
            onActionNotice={showBriefNotice}
            onNavigateContact={() => {
              setActiveTab('contact');
              scrollTopSmooth();
            }}
            onNavigateCars={() => {
              setActiveTab('cars');
              scrollTopSmooth();
            }}
            onBookOffer={handleBookOffer}
            initialOfferId={pendingOfferId}
            onClearInitialOffer={() => setPendingOfferId(null)}
          />
        )}

        {activeTab === 'cars' && (
          <CarsPage
            lang={siteLang}
            onActionNotice={showBriefNotice}
            onNavigateContact={() => {
              setActiveTab('contact');
              scrollTopSmooth();
            }}
          />
        )}

        {activeTab === 'contact' && (
          <ContactPage
            lang={siteLang}
            onActionNotice={showBriefNotice}
          />
        )}

        {activeTab === 'booking' && (
          <BookingPage
            lang={siteLang}
            preset={bookingPreset}
            onActionNotice={showBriefNotice}
            onNavigateCars={() => {
              setActiveTab('cars');
              scrollTopSmooth();
            }}
            onNavigateHome={() => {
              setActiveTab('home');
              scrollTopSmooth();
            }}
          />
        )}

        {activeTab === 'home' && (
          <HomePage
            lang={siteLang}
            onOpenBooking={openBookingPage}
            onNavigateCars={() => {
              setActiveTab('cars');
              scrollTopSmooth();
            }}
            onNavigateOffers={() => {
              setActiveTab('offers');
              scrollTopSmooth();
            }}
            onNavigateContact={() => {
              setActiveTab('contact');
              scrollTopSmooth();
            }}
          />
        )}
      </main>

      <SiteFooter
        lang={siteLang}
        activeTab={activeTab}
        onNavigate={handleBottomTabChange}
      />

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-24 left-1/2 z-50 max-w-[90vw] -translate-x-1/2 truncate rounded-full border-2 border-[#C86A2B]/45 bg-white/95 px-5 py-2.5 text-sm font-bold text-[#0A0A0A] shadow-[0_12px_30px_-10px_rgba(10,10,10,0.18)] backdrop-blur-md"
        >
          {notice}
        </div>
      )}

      <BottomNavbar
        activeTab={activeTab}
        onTabChange={handleBottomTabChange}
        onBookNowClick={handleBookClick}
      />

      {showLoader && (
        <LoadingScreen lang={siteLang} onComplete={handleLoaderComplete} />
      )}
    </div>
  );
}

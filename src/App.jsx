import { useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import WateryPortraitCanvas from './components/WateryPortraitCanvas';
import SidebarNav from './components/SidebarNav';
import HeroAndAbout from './components/HeroAndAbout';
import TreatmentsSection from './components/TreatmentsSection';
import ScienceAndOffers from './components/ScienceAndOffers';
import ContactAndFooter from './components/ContactAndFooter';
import BookingModal from './components/BookingModal';
import { SeamScrollThread } from './components/SeamScrollThread';
import StickerSlapFooter from '@/components/ui/sticker-slap-footer';
import ClinicPosterPage from './components/ClinicPosterPage';
import FooterQrWidget from './components/FooterQrWidget';
import { CLINIC_INFO } from './data/clinicData';

const SECTION_IDS = ['home', 'about', 'treatments', 'science', 'offers', 'contact'];

export default function App() {
  const [isPosterView, setIsPosterView] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('view') === 'poster';
  });
  const [revealStarted, setRevealStarted] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedBookingTreatment, setSelectedBookingTreatment] = useState('');

  useEffect(() => {
    const onPopState = () => {
      setIsPosterView(new URLSearchParams(window.location.search).get('view') === 'poster');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigatePosterView = (showPoster) => {
    const url = new URL(window.location.href);
    if (showPoster) {
      url.searchParams.set('view', 'poster');
    } else {
      url.searchParams.delete('view');
    }
    window.history.pushState({}, '', url.toString());
    setIsPosterView(showPoster);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    const observers = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-35% 0px -45% 0px',
          threshold: 0.01,
        }
      );
      obs.observe(el);
      observers.push(obs);
    });

    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal-fade').forEach((el) => revealObs.observe(el));

    return () => {
      observers.forEach((obs) => obs.disconnect());
      revealObs.disconnect();
    };
  }, []);

  const handleOpenBooking = (treatmentName = '') => {
    setSelectedBookingTreatment(treatmentName);
    setBookingOpen(true);
  };

  if (isPosterView) {
    return <ClinicPosterPage onBackToSite={() => navigatePosterView(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-[#d7c4b0] text-[#463529]">
      {/* Opening Minimal Ivory Preloader with Pure Gold Logo */}
      <Preloader onRevealStart={() => setRevealStarted(true)} />

      {/* Full-Bleed Sticky Portrait with Initial-Frame Watery Liquid Ripple */}
      <WateryPortraitCanvas src="/images/hero-portrait.jpg" revealActive={revealStarted} />

      {/* Razor-thin 50%-seam golden architectural scroll thread (desktop) */}
      <SeamScrollThread />

      {/* Fixed Left Sidebar Navigation */}
      <SidebarNav activeSection={activeSection} onOpenBooking={handleOpenBooking} />

      {/* 50/50 Right Scrolling Editorial Column */}
      <main className="relative z-10 w-full lg:ml-[50%] lg:w-1/2">
        <HeroAndAbout onOpenBooking={handleOpenBooking} />
        <TreatmentsSection onBookTreatment={handleOpenBooking} />
        <ScienceAndOffers onOpenBooking={handleOpenBooking} />
        <ContactAndFooter onOpenBooking={handleOpenBooking} />
      </main>

      {/* Full-Width Interactive Sticker Slap Footer tuned to Aesthera Silk Ivory, Satin Bronze & Gold */}
      <StickerSlapFooter
        wordmark="aesthera"
        homeHref="#home"
        navLabel="care"
        navHref="#treatments"
        chatHref={CLINIC_INFO.instagramUrl}
        chatLabel="dm on instagram"
        jobsLabel="signature care"
        jobs={[
          { title: 'medical hydrafacial', href: '#treatments' },
          { title: 'laser hair reduction', href: '#treatments' },
          { title: 'melasma & pigmentation', href: '#treatments' },
        ]}
        officeLabel="clinic"
        address={[
          '1st floor, mamatha hospital rd',
          'khammam, telangana 507002',
          'mon – sun: 10 am – 8 pm',
        ]}
        mapLabel="Google Maps"
        mapHref={CLINIC_INFO.googleMapsUrl}
        contactLabel="connect"
        email=""
        note="*dr. sowmya vara (mbbs, fam) — where science meets beauty."
        socials={[
          {
            kind: 'instagram',
            href: CLINIC_INFO.instagramUrl,
            label: 'Instagram @aestheraclinickhammam',
          },
        ]}
        stickers={[
          { kind: 'burst', text: 'glow' },
          'smiley',
          {
            label: 'Aesthera Clinic emblem sticker',
            node: (
              <div className="flex aspect-square w-full items-center justify-center rounded-full bg-[#faf6ef] p-[10%] shadow-[0_0_0_2px_#faf6ef]">
                <img
                  src="/images/aesthera-logo.png"
                  alt="Aesthera Clinic Sticker"
                  draggable={false}
                  className="h-full w-full object-contain pointer-events-none"
                />
              </div>
            ),
          },
          'heart',
          'daisy',
          { kind: 'bubble', text: 'skin!' },
          'bolt',
        ]}
        credits={[
          { role: 'physician', name: 'dr. sowmya vara (mbbs, fam)' },
          { role: 'location', name: 'papakabanda, khammam 507002' },
          { role: 'clinic', name: 'aesthera clinic' },
        ]}
        paper="#faf6ef"
        panel="#4e3b2e"
        ink="#463529"
        cream="#f5ede2"
        accent="#c59b4e"
        height="94svh"
        wordmarkMaxHeight="42svh"
        qrSlot={<FooterQrWidget onOpenPoster={() => navigatePosterView(true)} />}
      />

      {/* Appointment Request Modal */}
      <BookingModal
        isOpen={bookingOpen}
        initialTreatment={selectedBookingTreatment}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

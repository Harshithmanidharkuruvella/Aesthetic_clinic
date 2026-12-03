import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'treatments', label: 'TREATMENTS' },
  { id: 'science', label: 'PHILOSOPHY' },
  { id: 'contact', label: 'CONTACT' },
];

export default function SidebarNav({ activeSection, onOpenBooking }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Desktop Fixed Left Sidebar Overlay */}
      <aside
        aria-label="Primary Clinic Navigation"
        className="fixed inset-y-0 left-0 z-30 hidden w-[320px] xl:w-[370px] flex-col justify-between px-10 py-10 lg:flex pointer-events-none"
      >
        {/* Top Brand Wordmark Only (Zero Background) */}
        <div className="pointer-events-auto">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="inline-block transition-opacity hover:opacity-90"
          >
            <img
              src="/images/aesthera-wordmark.png"
              alt={CLINIC_INFO.brandName}
              className="h-12 w-auto object-contain drop-shadow-[0_2px_10px_rgba(38,25,18,0.55)] xl:h-14"
            />
          </a>
        </div>

        {/* Middle Vertical Links — Pure Floating Typography (Zero Box/Background) */}
        <nav className="pointer-events-auto my-auto flex flex-col items-start gap-2 pl-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className={`nav-editorial-link ${
                activeSection === item.id ? 'is-active' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Bottom Offset Double-Line Reservations CTA (Zero Background Fill) */}
        <div className="pointer-events-auto">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="btn-double-ivory drop-shadow-[0_2px_8px_rgba(38,25,18,0.6)]"
          >
            BOOK CONSULTATION
          </button>
        </div>
      </aside>

      {/* Mobile / Tablet Floating Top Bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-[#c5a15c]/30 bg-[#faf6ef]/95 px-5 py-3 backdrop-blur-md lg:hidden">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="inline-block"
        >
          <img
            src="/images/aesthera-wordmark.png"
            alt={CLINIC_INFO.brandName}
            className="h-9 w-auto object-contain drop-shadow-[0_1px_4px_rgba(70,53,41,0.3)]"
          />
        </a>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="border border-[#5c4738] bg-[#5c4738] px-3.5 py-2 font-sans-ui text-[10.5px] font-bold tracking-[0.2em] uppercase text-[#fffdf9]"
          >
            Book
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center border border-[#d8c4a8] text-[#463529]"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Ivory Navigation Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 flex flex-col justify-between bg-[#faf6ef] px-8 pb-10 pt-24 lg:hidden">
          <nav className="flex flex-col gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`font-editorial text-3xl font-normal tracking-wide transition-colors ${
                  activeSection === item.id ? 'text-[#463529]' : 'text-[#8a7560]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-[#d8c4a8] pt-6">
            <p className="font-crest text-sm tracking-[0.22em] uppercase text-[#463529]">
              {CLINIC_INFO.brandName}
            </p>
            <p className="mt-1.5 text-xs text-[#6e5b49]">
              {CLINIC_INFO.addressLine1}, {CLINIC_INFO.cityLine}
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="mt-5 w-full border border-[#5c4738] bg-[#5c4738] py-4 font-sans-ui text-[11px] font-bold tracking-[0.24em] uppercase text-[#fffdf9]"
            >
              BOOK CONSULTATION
            </button>
          </div>
        </div>
      )}
    </>
  );
}

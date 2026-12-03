import { useEffect, useState } from 'react';
import { ArrowUp, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

function LiveAnalogClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hours = now.getHours() % 12;
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const hourDeg = hours * 30 + minutes * 0.5;
  const minDeg = minutes * 6 + seconds * 0.1;
  const secDeg = seconds * 6;

  return (
    <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#c2a164]/65 bg-[#faf6ef]">
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        {[...Array(12)].map((_, idx) => {
          const angle = (idx * 30 * Math.PI) / 180;
          const x1 = 50 + Math.sin(angle) * 39;
          const y1 = 50 - Math.cos(angle) * 39;
          const x2 = 50 + Math.sin(angle) * 43;
          const y2 = 50 - Math.cos(angle) * 43;
          return (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#b99963"
              strokeWidth={idx % 3 === 0 ? '2' : '1'}
            />
          );
        })}
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="27"
          stroke="#463529"
          strokeWidth="2.4"
          strokeLinecap="round"
          transform={`rotate(${hourDeg} 50 50)`}
        />
        <line
          x1="50"
          y1="50"
          x2="50"
          y2="18"
          stroke="#463529"
          strokeWidth="1.6"
          strokeLinecap="round"
          transform={`rotate(${minDeg} 50 50)`}
        />
        <line
          x1="50"
          y1="54"
          x2="50"
          y2="15"
          stroke="#b99963"
          strokeWidth="1"
          strokeLinecap="round"
          transform={`rotate(${secDeg} 50 50)`}
        />
        <circle cx="50" cy="50" r="2.8" fill="#9e7b3b" />
      </svg>
    </div>
  );
}

export default function ContactAndFooter({ onOpenBooking }) {
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    const checkHours = () => {
      const hour = new Date().getHours();
      setIsOpenNow(hour >= CLINIC_INFO.openHour && hour < CLINIC_INFO.closeHour);
    };
    checkHours();
    const timer = setInterval(checkHours, 60000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* CONTACT & LOCATION (#contact) — Pure Silk Ivory */}
      <section
        id="contact"
        className="relative bg-[#faf6ef] px-5 pb-20 pt-24 text-[#463529] sm:px-14 sm:pb-28 xl:px-20"
      >
        {/* Live Opening Hours Box */}
        <div className="reveal-fade relative border border-[#d8c4a8] px-6 pb-8 pt-14 text-center">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2">
            <LiveAnalogClock />
          </div>
          <p className="font-sans-ui text-[10.5px] font-bold tracking-[0.26em] uppercase text-[#9e7b3b]">
            {isOpenNow ? "WE'RE CURRENTLY OPEN!" : 'OPEN DAILY FROM 10:00 AM'}
          </p>
          <p className="mt-2 font-editorial text-2xl font-normal tracking-wide text-[#463529] sm:text-[26px]">
            Monday – Sunday: 10:00 AM – 8:00 PM
          </p>
        </div>

        {/* 2-Column Contact Actions */}
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="cursor-pointer border-b border-[#d8c4a8] pb-5 text-left transition-colors hover:border-[#5c4738]"
          >
            <span className="block font-editorial text-2xl tracking-[0.06em] uppercase text-[#233c38]">
              Book Appointment
            </span>
            <span className="mt-1.5 block font-sans-ui text-[10px] font-bold tracking-[0.24em] uppercase text-[#8a7560]">
              Consultations &amp; Inquiries
            </span>
          </button>

          <a
            href={CLINIC_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="border-b border-[#d8c4a8] pb-5 text-left transition-colors hover:border-[#5c4738]"
          >
            <span className="block break-words font-editorial text-lg tracking-[0.03em] uppercase text-[#233c38] sm:text-xl xl:text-2xl">
              {CLINIC_INFO.instagramHandle}
            </span>
            <span className="mt-1.5 block font-sans-ui text-[10px] font-bold tracking-[0.24em] uppercase text-[#8a7560]">
              Instagram Direct Message
            </span>
          </a>
        </div>

        {/* 2-Column Location Card */}
        <div className="reveal-fade mt-16 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-editorial text-[42px] font-light leading-[1.08] text-[#5c4738] sm:text-[50px]">
              Where to
              <br />
              find us?
            </h2>
          </div>

          <div className="border border-[#d8c4a8] md:col-span-7">
            <div className="p-6 sm:p-7">
              <p className="font-crest text-sm font-medium tracking-[0.2em] uppercase text-[#463529]">
                {CLINIC_INFO.brandName}
              </p>
              <address className="mt-2.5 not-italic font-sans-ui text-sm leading-relaxed text-[#6e5b49]">
                {CLINIC_INFO.addressLine1}
                <br />
                {CLINIC_INFO.addressLine2}
                <br />
                {CLINIC_INFO.cityLine}
              </address>
            </div>
            <div className="h-44 w-full overflow-hidden border-t border-[#d8c4a8] bg-[#efe5d8]">
              <iframe
                title="Aesthera Clinic Khammam Location Map"
                src="https://maps.google.com/maps?q=Aesthera+Aesthetic+Clinic+Mamatha+Hospital+Road+Khammam+507002&t=&z=16&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[20%] sepia-[14%] contrast-[0.96]"
              />
            </div>
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between border-t border-[#d8c4a8] px-6 py-3.5 font-sans-ui text-[10px] font-bold tracking-[0.24em] uppercase text-[#233c38] transition-colors hover:bg-[#efe5d8]"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin size={13} />
                Google Maps
              </span>
              <span>&rarr;</span>
            </a>
          </div>
        </div>
      </section>

      {/* REVEAL GAP — Transparent Window Revealing the Portrait + Back-to-Top Cue */}
      <div className="relative flex h-44 items-center justify-center sm:h-52">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="ring-cue cursor-pointer text-[#fffdf9]"
        >
          <ArrowUp size={18} strokeWidth={1.5} />
        </button>
      </div>
    </>
  );
}

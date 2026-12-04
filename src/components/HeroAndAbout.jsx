import { CLINIC_INFO } from '../data/clinicData';

export default function HeroAndAbout({ onOpenBooking }) {
  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* HERO SECTION (#home): Full-screen portrait overlay on mobile; 50vh bottom-right block on desktop */}
      <section id="home" className="relative pt-[62svh] lg:pt-[50vh]">
        <div className="relative flex min-h-[38svh] flex-col items-center justify-center bg-transparent px-5 py-10 text-center sm:px-14 lg:min-h-[50vh] lg:bg-[#5c4738]">
          {/* Circular Double-Ringed Scroll Cue centered on the top edge (desktop only) */}
          <button
            type="button"
            onClick={scrollToAbout}
            aria-label="Scroll to clinic story"
            className="ring-cue hidden lg:flex absolute -top-7 left-1/2 -translate-x-1/2 cursor-pointer"
          >
            <svg
              width="16"
              height="26"
              viewBox="0 0 18 28"
              fill="none"
              aria-hidden="true"
              className="text-[#fffdf9]"
            >
              <rect
                x="1"
                y="1"
                width="16"
                height="26"
                rx="8"
                stroke="currentColor"
                strokeOpacity="0.85"
                strokeWidth="1.2"
              />
              <circle
                cx="9"
                cy="9"
                r="1.7"
                fill="currentColor"
                className="animate-scroll-dot"
              />
            </svg>
          </button>

          <h1 className="font-editorial text-[46px] font-light leading-[1.08] tracking-[0.01em] text-[#fffdf9] sm:text-[62px] xl:text-[72px]">
            Where science
            <br />
            <em className="italic font-light text-[#edd9b4]">meets beauty</em>
          </h1>
        </div>
      </section>

      {/* ABOUT & FOUNDER SECTION (#about) */}
      <section
        id="about"
        className="relative bg-[#5c4738] px-5 pb-20 pt-8 sm:px-14 sm:pb-28 sm:pt-14 xl:px-20"
      >
        {/* Editorial Lead-In Paragraph matching Salón Soňa */}
        <p className="reveal-fade max-w-xl font-sans-ui text-[15px] leading-[2] text-[#eadbc7]">
          <span className="mr-3 font-editorial text-[16px] font-medium tracking-[0.24em] uppercase text-[#fffdf9]">
            THE MOMENTS YOU DESERVE ONLY FOR YOU.
          </span>
          At {CLINIC_INFO.brandName}, led by {CLINIC_INFO.doctorName} ({CLINIC_INFO.doctorCredentials}
          ), clinical dermatology meets serene aesthetic artistry. Every protocol is
          thoughtfully tailored for Indian skin and hair—eschewing harsh trends in favor of
          quiet, lasting radiance.
        </p>

        {/* Asymmetric 2-Photo Editorial Strip */}
        <div className="reveal-fade mt-16 grid grid-cols-12 items-end gap-5 sm:gap-8">
          <div className="col-span-7 overflow-hidden bg-[#efe5d8]">
            <img
              src="/images/clinic-lounge.jpg"
              alt="Aesthera Clinic Khammam Interior"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
          <div className="col-span-5 overflow-hidden bg-[#efe5d8] lg:-mr-10 xl:-mr-16">
            <img
              src="/images/clinic-ritual.jpg"
              alt="Aesthera Clinic Skincare Ritual"
              className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Minimal Founder Split Block */}
        <div className="reveal-fade mt-20 grid grid-cols-1 gap-10 md:grid-cols-12 md:items-stretch">
          <div className="flex flex-col justify-between border-t border-[#e7d4b5]/35 pt-7 md:col-span-7">
            <blockquote className="font-editorial text-[24px] font-light italic leading-[1.52] text-[#fffdf9] sm:text-[27px]">
              &ldquo;{CLINIC_INFO.founderQuote}&rdquo;
            </blockquote>

            <div className="mt-8 flex items-center justify-between gap-4">
              <svg
                width="160"
                height="44"
                viewBox="0 0 220 56"
                fill="none"
                aria-label="Dr. Sowmya Vara Signature"
                className="text-[#fffdf9]"
              >
                <path
                  d="M12 40 C26 14, 42 12, 34 38 C28 52, 48 34, 58 28 C64 24, 66 36, 74 34 C82 32, 86 22, 94 26 C99 28, 96 38, 108 35 C122 32, 134 14, 146 28 C154 38, 166 26, 178 29 C190 32, 200 28, 212 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="animate-signature"
                />
              </svg>
              <button
                type="button"
                onClick={() => onOpenBooking('Clinical Skin Consultation')}
                className="cursor-pointer font-sans-ui text-[10px] font-bold tracking-[0.25em] uppercase text-[#e7d4b5] underline decoration-[#e7d4b5]/50 underline-offset-8 hover:text-[#fffdf9]"
              >
                Consult Dr. Sowmya
              </button>
            </div>
          </div>

          {/* Right Frame: Pure Aesthera Crest + Credentials */}
          <div className="flex flex-col border border-[#e7d4b5]/30 md:col-span-5">
            <div className="flex flex-1 items-center justify-center border-b border-[#e7d4b5]/25 bg-[#faf6ef] p-7">
              <img
                src="/images/aesthera-logo.png"
                alt="Aesthera Clinic Crest"
                className="h-28 w-28 object-contain"
              />
            </div>
            <div className="px-5 py-4 text-center">
              <p className="font-crest text-xs font-medium tracking-[0.22em] uppercase text-[#fffdf9]">
                {CLINIC_INFO.doctorName}
              </p>
              <p className="mt-1 font-sans-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-[#e7d4b5]">
                {CLINIC_INFO.doctorCredentials} &bull; Founder
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

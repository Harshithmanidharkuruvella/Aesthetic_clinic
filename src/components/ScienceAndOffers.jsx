import { CLINIC_INFO, PILLARS } from '../data/clinicData';

export default function ScienceAndOffers({ onOpenBooking }) {
  return (
    <>
      {/* Botanical Floral Horizontal Divider Strip */}
      <div className="relative h-28 w-full overflow-hidden bg-[#efe5d8] sm:h-36">
        <img
          src="/images/botanical-divider.jpg"
          alt="Luxury Botanical Detail"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* PHILOSOPHY / CLINICAL SCIENCE SECTION (#science) — Deep Botanical Sage-Teal */}
      <section
        id="science"
        className="relative bg-[#233c38] px-8 py-24 text-[#f6efe4] sm:px-14 sm:py-28 xl:px-20"
      >
        <div className="reveal-fade text-center">
          <h2 className="font-editorial text-[50px] font-light leading-[1.1] text-[#fffdf9] sm:text-[60px]">
            Science &amp; Care
          </h2>
        </div>

        {/* 2-Column Hairline Philosophy Blocks matching Salón Soňa Cosmetics */}
        <div className="reveal-fade mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="flex flex-col justify-between">
              <div>
                <div className="flex h-28 items-center justify-center border border-[#fffdf9]/25 px-6 text-center">
                  <span className="font-crest text-sm tracking-[0.24em] uppercase text-[#edd9b4]">
                    {pillar.eyebrow}
                  </span>
                </div>
                <h3 className="mt-6 font-editorial text-2xl font-normal text-[#fffdf9]">
                  {pillar.title}
                </h3>
                <p className="mt-3 font-sans-ui text-[14.5px] leading-[1.88] text-[#cddad6]">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-sans-ui text-[10px] font-bold tracking-[0.26em] uppercase text-[#fffdf9] underline decoration-[#fffdf9]/45 underline-offset-8 transition-colors hover:text-[#edd9b4]"
                >
                  {CLINIC_INFO.instagramHandle}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BRIDAL & GIFT VOUCHERS (#offers) — Sunlit Ivory Marble & Botanical Flat-Lay */}
      <section id="offers" className="relative overflow-hidden bg-[#faf6ef]">
        <img
          src="/images/botanical-divider.jpg"
          alt="Aesthera Clinic Gift & Bridal Care"
          className="h-[440px] w-full object-cover object-left sm:h-[490px]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(250,246,239,0.12) 0%, rgba(250,246,239,0.78) 50%, rgba(250,246,239,0.95) 100%)',
          }}
        />

        <div className="reveal-fade absolute inset-0 flex items-center justify-end px-8 sm:px-14 xl:px-20">
          <div className="max-w-xs text-right sm:max-w-sm">
            <h2 className="font-editorial text-[44px] font-light leading-[1.08] text-[#233c38] sm:text-[52px]">
              Gift &amp; Bridal
              <br />
              Vouchers
            </h2>
            <p className="mt-4 font-editorial text-[14px] font-medium tracking-[0.22em] uppercase text-[#5c4738]">
              BESPOKE SKIN &amp; GLOW RITUALS.
            </p>
            <p className="mt-3 font-sans-ui text-sm leading-relaxed text-[#6e5b49]">
              Delight someone special or prepare for your wedding day with customized consultations
              at {CLINIC_INFO.brandName}.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => onOpenBooking('Pre-Bridal & Gift Care Package')}
                className="cursor-pointer font-sans-ui text-[10.5px] font-bold tracking-[0.26em] uppercase text-[#233c38] underline decoration-[#233c38]/45 underline-offset-8 transition-colors hover:text-[#9e7b3b]"
              >
                CONTACT US
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, MapPin, Instagram, Star, Clock, ArrowLeft, Sparkles } from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';
import { downloadClinicPoster, getClinicPosterUrl } from '../utils/posterGenerator';

export default function ClinicPosterPage({ onBackToSite }) {
  const [qrSrc, setQrSrc] = useState('');
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    QRCode.toDataURL(getClinicPosterUrl(), {
      width: 220,
      margin: 2,
      color: { dark: '#463529', light: '#faf6ef' },
    }).then(setQrSrc);
  }, []);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadClinicPoster();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#efe5d8] px-4 py-8 text-[#463529] sm:px-8 sm:py-12">
      {/* Top Action Bar */}
      <div className="mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToSite}
          className="inline-flex cursor-pointer items-center gap-2 font-sans-ui text-xs font-bold tracking-[0.18em] uppercase text-[#5c4738] hover:text-[#9e7b3b]"
        >
          <ArrowLeft size={16} />
          Full Website
        </button>

        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="inline-flex cursor-pointer items-center gap-2 border border-[#5c4738] bg-[#5c4738] px-5 py-2.5 font-sans-ui text-[11px] font-bold tracking-[0.2em] uppercase text-[#fffdf9] transition-colors hover:bg-[#463529]"
        >
          <Download size={15} />
          {downloading ? 'Preparing Poster...' : 'Download Poster'}
        </button>
      </div>

      {/* Framed Luxury Clinic Poster */}
      <article className="mx-auto max-w-3xl border-2 border-[#c59b4e] bg-[#faf6ef] p-3 shadow-[0_24px_60px_rgba(70,53,41,0.16)] sm:p-5">
        <div className="border border-[#c59b4e]/45">
          {/* Poster Header */}
          <header className="bg-[#4e3b2e] px-6 py-10 text-center text-[#fffdf9] sm:px-12">
            <img
              src="/images/aesthera-logo.png"
              alt="Aesthera Clinic Logo"
              className="mx-auto h-24 w-24 object-contain sm:h-28 sm:w-28"
            />
            <h1 className="mt-4 font-crest text-2xl tracking-[0.28em] uppercase sm:text-4xl">
              {CLINIC_INFO.brandName}
            </h1>
            <p className="mt-2 font-sans-ui text-[11px] font-semibold tracking-[0.26em] uppercase text-[#edd6a4]">
              {CLINIC_INFO.tagline} &bull; Khammam
            </p>
          </header>

          <div className="px-6 py-10 sm:px-12">
            {/* Google Profile Rating & Doctor */}
            <div className="flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 border border-[#c59b4e]/60 bg-[#efe5d8] px-5 py-2 font-sans-ui text-xs font-bold tracking-[0.18em] uppercase text-[#463529]">
                <Star size={14} className="fill-[#c59b4e] text-[#c59b4e]" />
                <span>5.0 Google &amp; Clinic Rating</span>
              </div>

              <p className="mt-7 font-sans-ui text-[10.5px] font-bold tracking-[0.26em] uppercase text-[#9e7b3b]">
                {CLINIC_INFO.doctorRole}
              </p>
              <h2 className="mt-1.5 font-editorial text-3xl font-light text-[#463529] sm:text-4xl">
                {CLINIC_INFO.doctorName}, {CLINIC_INFO.doctorCredentials}
              </h2>
            </div>

            {/* Services Grid */}
            <div className="mt-9 border-y border-[#d8c4a8] py-8">
              <p className="flex items-center justify-center gap-2 text-center font-sans-ui text-[10.5px] font-bold tracking-[0.26em] uppercase text-[#9e7b3b]">
                <Sparkles size={13} />
                Signature Skin, Laser &amp; Hair Services
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2.5 text-center font-sans-ui text-sm text-[#463529] sm:grid-cols-2 sm:text-left">
                {TREATMENTS.slice(0, 10).map((t) => (
                  <li key={t.id} className="border-b border-[#d8c4a8]/55 pb-2">
                    {t.name}
                  </li>
                ))}
              </ul>
            </div>

            {/* Highlighted Social Profiles & Quick Connect (No Street Address) */}
            <div className="mt-8 border-2 border-[#c59b4e] bg-[#4e3b2e] p-6 text-[#fffdf9] sm:p-8">
              <p className="text-center font-sans-ui text-[10.5px] font-bold tracking-[0.28em] uppercase text-[#edd6a4]">
                Follow &amp; Connect With Us
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 border border-[#d4af6a] bg-[#faf6ef] p-4 text-[#463529] transition-transform hover:-translate-y-0.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c59b4e] text-[#fffdf9]">
                    <Instagram size={18} />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-sans-ui text-[10px] font-bold tracking-[0.2em] uppercase text-[#9e7b3b]">
                      Instagram
                    </span>
                    <span className="block truncate font-sans-ui text-sm font-bold text-[#463529]">
                      {CLINIC_INFO.instagramHandle}
                    </span>
                  </div>
                </a>

                <a
                  href={CLINIC_INFO.threadsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 border border-[#d4af6a] bg-[#faf6ef] p-4 text-[#463529] transition-transform hover:-translate-y-0.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c59b4e] font-sans-ui text-base font-bold text-[#fffdf9]">
                    @
                  </span>
                  <div className="min-w-0">
                    <span className="block font-sans-ui text-[10px] font-bold tracking-[0.2em] uppercase text-[#9e7b3b]">
                      Threads
                    </span>
                    <span className="block truncate font-sans-ui text-sm font-bold text-[#463529]">
                      {CLINIC_INFO.instagramHandle}
                    </span>
                  </div>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#e7d4b5]/25 pt-4 text-xs text-[#f5ede2]">
                <span className="inline-flex items-center gap-2">
                  <Clock size={14} className="text-[#edd6a4]" />
                  {CLINIC_INFO.hoursDisplay} &bull; Khammam
                </span>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#edd6a4] underline decoration-[#edd6a4]/60 underline-offset-4 hover:text-white"
                >
                  <MapPin size={14} />
                  Google Maps Directions
                </a>
              </div>
            </div>

            {/* Embedded QR Code */}
            {qrSrc && (
              <div className="mt-6 flex flex-col items-center gap-3 border border-[#d8c4a8] bg-[#efe5d8]/45 p-5 text-center sm:flex-row sm:justify-center sm:text-left">
                <img
                  src={qrSrc}
                  alt="Scan to open Aesthera Clinic Poster"
                  className="h-24 w-24 border border-[#c59b4e]/60 bg-[#faf6ef] p-1"
                />
                <p className="max-w-xs font-sans-ui text-xs leading-relaxed text-[#5c4738]">
                  Scan this QR code anytime to open our clinic services, ratings, and social profiles or download the poster.
                </p>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

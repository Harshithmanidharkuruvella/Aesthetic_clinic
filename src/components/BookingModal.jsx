import { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';

const TIME_SLOTS = ['10:30 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM', '07:15 PM'];

export default function BookingModal({ isOpen, initialTreatment, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(initialTreatment || 'Clinical Skin Consultation');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('12:00 PM');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTreatment(initialTreatment || 'Clinical Skin Consultation');
    setSubmitted(false);
  }, [initialTreatment, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#463529]/55 p-4 backdrop-blur-xs"
    >
      <div className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-[#d8c4a8] bg-[#faf6ef] p-8 text-[#463529] sm:p-11">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close consultation modal"
          className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center text-[#7d6854] transition-colors hover:text-[#463529]"
        >
          <X size={20} />
        </button>

        {/* Brand Header with Pure Logo */}
        <div className="flex items-center gap-3.5 border-b border-[#d8c4a8] pb-5">
          <img
            src="/images/aesthera-logo.png"
            alt="Aesthera Clinic Logo"
            className="h-12 w-12 object-contain"
          />
          <div>
            <p className="font-crest text-[11px] tracking-[0.26em] uppercase text-[#9e7b3b]">
              {CLINIC_INFO.brandName}
            </p>
            <h2
              id="booking-modal-title"
              className="mt-0.5 font-editorial text-3xl font-light text-[#463529]"
            >
              Request an Appointment
            </h2>
          </div>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center text-[#233c38]">
              <CheckCircle2 size={30} />
            </div>
            <h3 className="mt-4 font-editorial text-3xl font-light text-[#463529]">
              Consultation Request Ready
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#6e5b49]">
              Thank you, <strong className="text-[#463529]">{name}</strong>. Your preferred slot for{' '}
              <strong className="text-[#463529]">{treatment}</strong>
              {date ? ` on ${date}` : ''} at <strong className="text-[#463529]">{timeSlot}</strong>{' '}
              is ready for {CLINIC_INFO.brandName}.
            </p>

            <p className="mt-5 text-xs leading-relaxed text-[#7d6854]">
              Confirm directly via Instagram DM ({CLINIC_INFO.instagramHandle}) or visit us at{' '}
              {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-5">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-[#5c4738] bg-[#5c4738] px-6 py-3 font-sans-ui text-[10px] font-bold tracking-[0.24em] uppercase text-[#fffdf9]"
              >
                Message on Instagram
              </a>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer font-sans-ui text-[11px] font-bold tracking-[0.2em] uppercase text-[#7d6854] hover:text-[#463529]"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-[10px] font-bold tracking-[0.22em] uppercase text-[#9e7b3b]"
                >
                  Full Name *
                </label>
                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full border border-[#d8c4a8] bg-[#fffdf9] px-3.5 py-2.5 text-sm text-[#463529] placeholder-[#a4927e] focus:border-[#5c4738] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-[10px] font-bold tracking-[0.22em] uppercase text-[#9e7b3b]"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-2 w-full border border-[#d8c4a8] bg-[#fffdf9] px-3.5 py-2.5 text-sm text-[#463529] placeholder-[#a4927e] focus:border-[#5c4738] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-treatment"
                className="block text-[10px] font-bold tracking-[0.22em] uppercase text-[#9e7b3b]"
              >
                Treatment or Concern
              </label>
              <select
                id="booking-treatment"
                name="treatment"
                value={treatment}
                onChange={(e) => setTreatment(e.target.value)}
                className="mt-2 w-full border border-[#d8c4a8] bg-[#fffdf9] px-3.5 py-2.5 text-sm text-[#463529] focus:border-[#5c4738] focus:outline-none"
              >
                <option value="Clinical Skin Consultation">
                  Dr. Sowmya Vara — Clinical Skin &amp; Hair Consultation
                </option>
                <option value="Pre-Bridal & Gift Care Package">
                  Signature Bridal &amp; Glow Care Package
                </option>
                {TREATMENTS.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-[10px] font-bold tracking-[0.22em] uppercase text-[#9e7b3b]"
                >
                  Preferred Date
                </label>
                <input
                  id="booking-date"
                  name="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-2 w-full border border-[#d8c4a8] bg-[#fffdf9] px-3.5 py-2.5 text-sm text-[#463529] focus:border-[#5c4738] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="booking-time"
                  className="block text-[10px] font-bold tracking-[0.22em] uppercase text-[#9e7b3b]"
                >
                  Preferred Time
                </label>
                <select
                  id="booking-time"
                  name="timeSlot"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="mt-2 w-full border border-[#d8c4a8] bg-[#fffdf9] px-3.5 py-2.5 text-sm text-[#463529] focus:border-[#5c4738] focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-[10px] font-bold tracking-[0.22em] uppercase text-[#9e7b3b]"
              >
                Notes (Optional)
              </label>
              <textarea
                id="booking-notes"
                name="notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your skin or hair concern..."
                className="mt-2 w-full border border-[#d8c4a8] bg-[#fffdf9] px-3.5 py-2.5 text-sm text-[#463529] placeholder-[#a4927e] focus:border-[#5c4738] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-[#8a7560]">
                {CLINIC_INFO.addressLine1}, Khammam
              </span>
              <button
                type="submit"
                className="cursor-pointer border border-[#5c4738] bg-[#5c4738] px-7 py-3.5 font-sans-ui text-[10.5px] font-bold tracking-[0.24em] uppercase text-[#fffdf9] transition-colors hover:bg-[#463529]"
              >
                CONFIRM REQUEST
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

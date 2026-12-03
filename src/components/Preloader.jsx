import { useEffect, useState } from 'react';
import { CLINIC_INFO } from '../data/clinicData';

export default function Preloader({ onRevealStart, onComplete }) {
  const [phase, setPhase] = useState('loading'); // 'loading' -> 'lifting' -> 'done'

  useEffect(() => {
    const revealTimer = setTimeout(() => {
      setPhase('lifting');
      onRevealStart?.();
    }, 1400);

    const doneTimer = setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2150);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(doneTimer);
    };
  }, [onRevealStart, onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      aria-label="Loading Aesthera Clinic"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#faf6ef] transition-opacity duration-700 ease-out ${
        phase === 'lifting' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Circular Aesthera Gold Emblem */}
      <div className="w-40 sm:w-48 transition-transform duration-700">
        <img
          src="/images/aesthera-logo.png"
          alt={CLINIC_INFO.brandName}
          className="h-auto w-full object-contain"
        />
      </div>

      {/* Minimal Gold Hairline Progress */}
      <div className="mt-7 h-[1px] w-32 overflow-hidden bg-[#e4d5c0]">
        <div className="h-full w-full bg-[#b48a3e] animate-preloader-line" />
      </div>
    </div>
  );
}

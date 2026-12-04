import { useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { ProjectShowcase } from '@/components/ui/project-showcase';
import { CLINIC_INFO, TREATMENT_TABS, TREATMENTS } from '../data/clinicData';

export default function TreatmentsSection({ onBookTreatment }) {
  const [activeTab, setActiveTab] = useState('skin');
  const [selectedTreatment, setSelectedTreatment] = useState(null);

  const visibleTreatments = TREATMENTS.filter((t) => t.category === activeTab);
  const showcaseItems = visibleTreatments.map((t) => ({
    id: t.id,
    title: t.name,
    description: t.summary,
    meta: t.duration,
    image: t.previewImage,
  }));

  const handleSelectItem = (item) => {
    const matched = TREATMENTS.find((t) => t.id === item.id || t.name === item.title);
    if (matched) setSelectedTreatment(matched);
  };

  return (
    <section
      id="treatments"
      className="relative bg-[#efe5d8] px-5 py-20 text-[#463529] sm:px-14 sm:py-28 xl:px-20"
    >
      <div className="reveal-fade text-center">
        <h2 className="font-editorial text-[50px] font-light leading-[1.1] text-[#5c4738] sm:text-[60px]">
          Treatments
        </h2>
      </div>

      {/* Minimal 2-Tab Hairline Switcher */}
      <div className="mt-12 grid grid-cols-2">
        {TREATMENT_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer border py-4 px-3 text-center font-sans-ui text-[10px] font-bold tracking-[0.24em] uppercase transition-colors duration-300 sm:text-[11px] ${
                isActive
                  ? 'border-[#b99963]/60 border-b-[#efe5d8] bg-[#efe5d8] text-[#463529]'
                  : 'border-[#b99963]/25 bg-[#e6dac9]/70 text-[#8a7560] hover:text-[#463529]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Cursor-Following Floating Preview Showcase integrated directly inside Treatments */}
      <div className="border-x border-b border-[#b99963]/30 px-6 pb-10 pt-8 sm:px-10">
        <ProjectShowcase items={showcaseItems} onSelectItem={handleSelectItem} />
      </div>

      {/* Treatment Detail Drawer (portaled to document.body so it sits above fixed navbars) */}
      {selectedTreatment &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="treatment-detail-title"
            onClick={() => setSelectedTreatment(null)}
            className="fixed inset-0 z-50 flex justify-end bg-[#463529]/55 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full max-w-xl overflow-y-auto border-l border-[#d8c4a8] bg-[#faf6ef] text-[#463529]"
            >
              {/* Sticky Top Bar so Close button is always reachable on mobile */}
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#d8c4a8] bg-[#faf6ef]/95 px-6 py-4 backdrop-blur-sm sm:px-10">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/aesthera-logo.png"
                    alt="Aesthera Clinic Logo"
                    className="h-9 w-9 object-contain"
                  />
                  <span className="font-crest text-[11px] tracking-[0.26em] uppercase text-[#9e7b3b]">
                    {CLINIC_INFO.brandName}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTreatment(null)}
                  aria-label="Close treatment details"
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 border border-[#d8c4a8] bg-[#efe5d8] px-3.5 py-2 font-sans-ui text-[11px] font-bold tracking-[0.16em] uppercase text-[#463529] transition-colors hover:border-[#5c4738]"
                >
                  <span>Close</span>
                  <X size={16} />
                </button>
              </div>

              <div className="px-6 pb-12 pt-7 sm:px-12">
                <h3
                  id="treatment-detail-title"
                  className="mt-2 font-editorial text-4xl font-light leading-tight text-[#463529] sm:text-5xl"
                >
                  {selectedTreatment.name}
                </h3>

                <p className="mt-2 font-sans-ui text-[10px] font-bold tracking-[0.26em] uppercase text-[#9e7b3b]">
                  {selectedTreatment.lead}
                </p>

                <div className="mt-7 overflow-hidden">
                  <img
                    src={selectedTreatment.previewImage}
                    alt={selectedTreatment.name}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                <div className="mt-5 flex items-center justify-between border-y border-[#d8c4a8] py-3.5 font-sans-ui text-xs text-[#6e5b49]">
                  <span>Session Duration: {selectedTreatment.duration}</span>
                  <span>{selectedTreatment.sessionNote}</span>
                </div>

                <p className="mt-6 font-sans-ui text-[15px] leading-[1.9] text-[#5c4738]">
                  {selectedTreatment.summary}
                </p>

                <div className="mt-8">
                  <h4 className="font-sans-ui text-[10px] font-bold tracking-[0.24em] uppercase text-[#9e7b3b]">
                    Clinical Protocol
                  </h4>
                  <ol className="mt-4 space-y-3.5">
                    {selectedTreatment.steps.map((step, idx) => (
                      <li key={idx} className="flex gap-4 text-sm leading-relaxed text-[#5c4738]">
                        <span className="font-editorial text-lg text-[#9e7b3b]">0{idx + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-8 border-t border-[#d8c4a8] pt-6">
                  <h4 className="font-sans-ui text-[10px] font-bold tracking-[0.24em] uppercase text-[#9e7b3b]">
                    Expected Benefits
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[#463529]">
                    {selectedTreatment.benefits.map((b, i) => (
                      <li key={i}>&mdash; {b}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-[#d8c4a8] pt-6">
                  <div>
                    <p className="font-crest text-xs tracking-[0.2em] uppercase text-[#463529]">
                      {CLINIC_INFO.doctorName}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#8a7560]">{CLINIC_INFO.doctorCredentials}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = selectedTreatment.name;
                      setSelectedTreatment(null);
                      onBookTreatment(chosen);
                    }}
                    className="cursor-pointer border border-[#5c4738] bg-[#5c4738] px-6 py-3.5 font-sans-ui text-[10px] font-bold tracking-[0.24em] uppercase text-[#fffdf9] transition-colors hover:bg-[#463529]"
                  >
                    BOOK TREATMENT
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

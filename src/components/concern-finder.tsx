"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionReveal } from "@/components/motion-reveal";
import { buildWhatsAppUrl } from "@/lib/clinic-data";

interface ConcernOption {
  id: string;
  label: string;
  treatment: string;
  duration: string;
  comfort: string;
  summary: string;
}

const CONCERNS: ConcernOption[] = [
  {
    id: "stained-teeth",
    label: "Stained Teeth",
    treatment: "Laser Teeth Whitening & Smile Design",
    duration: "45 Mins • Single Visit",
    comfort: "Zero Sensitivity",
    summary: "Up to 6 shades brighter in one lunch-hour visit.",
  },
  {
    id: "tooth-pain",
    label: "Tooth Pain",
    treatment: "Painless Root Canal & Implants",
    duration: "30 Mins • Single Sitting",
    comfort: "Gentle Numbing",
    summary: "Stops toothache fast with rotary micro-endodontics.",
  },
  {
    id: "crooked-teeth",
    label: "Crooked Teeth",
    treatment: "Clear Aligners & Braces",
    duration: "15 Min 3D Scan • 0% EMI",
    comfort: "Invisible Trays",
    summary: "Preview your future smile in 3D on day one.",
  },
  {
    id: "acne-scars",
    label: "Acne & Scars",
    treatment: "Acne, Scar & Pigmentation Laser",
    duration: "30 Mins • Zero Downtime",
    comfort: "US-FDA Laser",
    summary: "Clears stubborn acne marks & melasma safely.",
  },
  {
    id: "dull-skin",
    label: "Dull Skin",
    treatment: "HydraFacial & Skin Rejuvenation",
    duration: "40 Mins • Instant Glow",
    comfort: "Soothing Hydration",
    summary: "Deep pore cleansing & peptide glow in one session.",
  },
  {
    id: "hair-fall",
    label: "Hair Thinning",
    treatment: "Hair Fall & PRP Therapy",
    duration: "45 Mins • Doctor-Led",
    comfort: "Numbing Applied",
    summary: "Strengthens follicles and reduces hair fall naturally.",
  },
];

export function ConcernFinder() {
  const [selectedId, setSelectedId] = useState<string>(CONCERNS[0].id);
  const prefersReducedMotion = useReducedMotion();
  const active = CONCERNS.find((c) => c.id === selectedId) ?? CONCERNS[0];

  const whatsappUrl = buildWhatsAppUrl(
    `Hi AuraCare, I selected "${active.label}" and would like to book ${active.treatment}.`
  );

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Quick Match
              </p>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-2xl">
                What brings you in today?
              </h2>
            </div>
            <p className="text-xs text-slate-500 sm:text-sm">
              Tap a concern for instant slot details
            </p>
          </div>

          {/* Sleek horizontal pill selector with >=40px thumb target */}
          <div
            role="tablist"
            aria-label="Dental and skin concerns"
            className="mt-6 flex gap-2.5 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CONCERNS.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`min-h-[40px] shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                    isSelected
                      ? "border-[#0D9488] bg-[#0D9488] text-white"
                      : "border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Slim hairline recommendation bar */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="mt-6 flex flex-col justify-between gap-5 border-t border-b border-slate-200/80 py-6 sm:flex-row sm:items-center sm:py-7"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-[#0F172A] sm:text-lg">
                    {active.treatment}
                  </h3>
                  <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#0D9488]">
                    {active.comfort}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  {active.summary}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Clock className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                  {active.duration}
                </p>
              </div>

              <Button
                asChild
                variant="whatsapp"
                size="default"
                className="min-h-[44px] w-fit shrink-0"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book Slot</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Button>
            </motion.div>
          </AnimatePresence>
        </MotionReveal>
      </div>
    </section>
  );
}

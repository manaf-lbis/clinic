"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollLinkedSection } from "@/components/motion-reveal";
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
    duration: "45 Mins · Single Visit",
    comfort: "Zero Sensitivity",
    summary: "Up to 6 shades brighter in one calm, lunch-hour appointment.",
  },
  {
    id: "tooth-pain",
    label: "Tooth Pain",
    treatment: "Painless Root Canal & Implants",
    duration: "30 Mins · Single Sitting",
    comfort: "Gentle Numbing",
    summary: "Resolves toothache swiftly using rotary micro-endodontics.",
  },
  {
    id: "crooked-teeth",
    label: "Crooked Teeth",
    treatment: "Clear Aligners & Braces",
    duration: "15 Min 3D Scan · 0% EMI",
    comfort: "Invisible Trays",
    summary: "Preview your future smile in 3D on your very first visit.",
  },
  {
    id: "acne-scars",
    label: "Acne & Scars",
    treatment: "Acne, Scar & Pigmentation Laser",
    duration: "30 Mins · Zero Downtime",
    comfort: "US-FDA Laser",
    summary: "Clears stubborn acne marks and melasma with cold-tip comfort.",
  },
  {
    id: "dull-skin",
    label: "Dull Skin",
    treatment: "HydraFacial & Skin Rejuvenation",
    duration: "40 Mins · Instant Glow",
    comfort: "Soothing Hydration",
    summary: "Deep pore cleansing and medical peptide infusion in one session.",
  },
  {
    id: "hair-fall",
    label: "Hair Thinning",
    treatment: "Hair Fall & PRP Therapy",
    duration: "45 Mins · Doctor-Led",
    comfort: "Numbing Applied",
    summary: "Strengthens follicles and restores hair density naturally.",
  },
];

export function ConcernFinder() {
  const [selectedId, setSelectedId] = useState<string>(CONCERNS[0].id);
  const active = CONCERNS.find((c) => c.id === selectedId) ?? CONCERNS[0];

  const whatsappUrl = buildWhatsAppUrl(
    `Hi AuraCare, I selected "${active.label}" and would like to book ${active.treatment}.`
  );

  return (
    <section className="border-b border-slate-200/70 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollLinkedSection>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                Quick Match
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.025em] text-slate-900 sm:text-2xl lg:text-[1.75rem]">
                What brings you in today?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Select a concern for instant treatment details.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {CONCERNS.map((item) => {
                  const isSelected = item.id === selectedId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
                        isSelected
                          ? "text-white"
                          : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-600/40 hover:text-slate-900"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="concernActivePill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-600 to-cyan-600"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="rounded-2xl border border-slate-200/80 bg-[#F5F7FA]/80 p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700 border border-teal-200/60">
                      {active.comfort}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-teal-600" />
                      {active.duration}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-base font-semibold text-slate-900 sm:text-lg">
                    {active.treatment}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {active.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <Button asChild size="default">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Book on WhatsApp</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </Button>

                    <a
                      href="#book"
                      className="text-xs font-medium text-teal-700 transition-colors hover:text-teal-900 sm:text-sm"
                    >
                      Or use booking form →
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </ScrollLinkedSection>
      </div>
    </section>
  );
}

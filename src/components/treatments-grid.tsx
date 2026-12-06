"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Droplets,
  HeartPulse,
  RotateCw,
  ShieldCheck,
  Smile,
  Sparkles,
  Zap,
} from "lucide-react";
import { MotionReveal, ScrollLinkedSection } from "@/components/motion-reveal";
import {
  TREATMENTS,
  buildWhatsAppUrl,
  type TreatmentItem,
} from "@/lib/clinic-data";

const ICON_MAP: Record<TreatmentItem["iconName"], React.ElementType> = {
  Sparkles,
  ShieldCheck,
  Smile,
  Zap,
  Droplets,
  HeartPulse,
};

type FilterTab = "All" | "Dental" | "Dermatology";

function FlipTreatmentCard({
  item,
  delay,
}: {
  item: TreatmentItem;
  delay: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const Icon = ICON_MAP[item.iconName];

  return (
    <MotionReveal delay={delay} immediate className="h-full [perspective:1000px]">
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative min-h-[235px] w-full"
      >
        {/* Front Face */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-colors hover:border-teal-500/40 sm:p-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                {item.badge}
              </span>
            </div>

            <h3 className="mt-4 text-base font-semibold tracking-[-0.015em] text-slate-900 sm:text-[1.0625rem]">
              {item.name}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {item.description}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#0D9488] cursor-pointer"
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Details</span>
            </button>

            <a
              href={buildWhatsAppUrl(item.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 px-1.5 text-xs font-semibold text-teal-600 transition-colors hover:text-teal-800"
            >
              <span>Book</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Back Face (Flipped) */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 flex h-full flex-col justify-between rounded-2xl border border-teal-200 bg-[#0F172A] p-5 text-white shadow-md sm:p-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                {item.category}
              </span>
              <span className="text-xs font-semibold text-slate-300">
                {item.price}
              </span>
            </div>

            <h3 className="mt-2.5 text-base font-bold text-white">
              {item.name}
            </h3>

            <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                <span>{item.badge}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                <span>US-FDA Approved • 100% Painless</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                <span>Written Estimate Before Procedure</span>
              </li>
            </ul>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3">
            <button
              type="button"
              onClick={() => setFlipped(false)}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              <span>← Back</span>
            </button>

            <a
              href={buildWhatsAppUrl(item.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[#16A34A] px-3.5 text-xs font-semibold text-white hover:bg-[#15803D]"
            >
              <span>Book Slot</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </MotionReveal>
  );
}

export function TreatmentsGrid() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const filtered =
    activeTab === "All"
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === activeTab);

  return (
    <section
      id="treatments"
      className="scroll-mt-16 border-b border-slate-200/70 bg-[#F5F7FA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollLinkedSection>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                Treatments
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.025em] text-slate-900 sm:text-2xl lg:text-[1.75rem]">
                Dental &amp; Dermatology Care
              </h2>
            </div>

            <div className="inline-flex w-fit items-center gap-1 rounded-full border border-slate-200 bg-white p-1">
              {(["All", "Dental", "Dermatology"] as FilterTab[]).map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative min-h-[36px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="treatmentFilterPill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-600 to-cyan-600"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollLinkedSection>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          >
            {filtered.map((item, idx) => (
              <FlipTreatmentCard key={item.id} item={item} delay={idx * 0.05} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

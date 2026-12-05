"use client";

import { useState, type MouseEvent } from "react";
import {
  ChevronDown,
  Droplets,
  HeartPulse,
  ShieldCheck,
  Smile,
  Sparkles,
  Zap,
} from "lucide-react";
import { MotionReveal } from "@/components/motion-reveal";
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

function TreatmentTile({
  item,
  delay,
  mobileHidden,
}: {
  item: TreatmentItem;
  delay: number;
  mobileHidden: boolean;
}) {
  const Icon = ICON_MAP[item.iconName];
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <MotionReveal
      delay={delay}
      className={`relative flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 transition-colors sm:p-7 ${
        mobileHidden ? "hidden md:flex" : "flex"
      }`}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
        className="flex h-full flex-col justify-between"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(240px circle at ${spot.x}px ${spot.y}px, rgba(13, 148, 136, 0.08), transparent 70%)`,
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488]">
              <Icon className="h-4 w-4" />
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              {item.badge}
            </span>
          </div>

          <h3 className="mt-3.5 text-base font-bold text-[#0F172A] sm:text-lg">
            {item.name}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {item.description}
          </p>
        </div>

        <a
          href={buildWhatsAppUrl(item.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 mt-4 inline-flex w-fit items-center text-xs font-semibold text-[#0D9488] transition-colors hover:text-[#16A34A] sm:text-sm"
        >
          Book This Treatment →
        </a>
      </div>
    </MotionReveal>
  );
}

export function TreatmentsGrid() {
  const [showAllMobile, setShowAllMobile] = useState(false);

  return (
    <section
      id="treatments"
      className="scroll-mt-16 border-t border-slate-200/70 bg-[#F8FAFC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <MotionReveal>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
              Dental &amp; Dermatology
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              Specialized Treatments
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Clear procedures with upfront consultation estimates.
            </p>
          </div>
        </MotionReveal>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {TREATMENTS.map((item, idx) => (
            <TreatmentTile
              key={item.id}
              item={item}
              delay={idx * 0.04}
              mobileHidden={!showAllMobile && idx >= 3}
            />
          ))}
        </div>

        {/* Mobile-only compact toggle so mobile stays short */}
        <div className="mt-6 text-center md:hidden">
          <button
            type="button"
            onClick={() => setShowAllMobile((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0D9488] hover:text-[#0D9488] cursor-pointer"
          >
            <span>
              {showAllMobile ? "Show fewer treatments" : "View all 6 treatments"}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${
                showAllMobile ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}

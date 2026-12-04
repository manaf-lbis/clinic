"use client";

import { TRUST_METRICS } from "@/lib/clinic-data";
import { MotionReveal } from "@/components/motion-reveal";

export function TrustMetrics() {
  return (
    <section className="border-y border-slate-200/70 bg-[#F8FAFC]">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-7">
        <MotionReveal>
          <div className="grid grid-cols-2 gap-y-4 gap-x-6 md:grid-cols-4 md:divide-x md:divide-slate-200/80 md:gap-0">
            {TRUST_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col items-start md:items-center md:px-4 md:text-center"
              >
                <span className="text-lg font-extrabold tracking-tight text-[#0D9488] sm:text-2xl">
                  {metric.value}
                </span>
                <span className="mt-0.5 text-xs font-medium text-slate-600 sm:text-sm">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

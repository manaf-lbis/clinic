"use client";

import { TRUST_METRICS } from "@/lib/clinic-data";
import { MotionReveal } from "@/components/motion-reveal";

export function TrustMetrics() {
  return (
    <section className="border-y border-slate-200/70 bg-[#F5F7FA]">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-slate-200/80">
          {TRUST_METRICS.map((metric, idx) => (
            <MotionReveal
              key={metric.label}
              delay={idx * 0.06}
              yOffset={20}
              className="flex flex-col items-start md:items-center md:px-6 md:text-center"
            >
              <span className="text-xl font-semibold tracking-tight text-teal-700 sm:text-2xl">
                {metric.value}
              </span>
              <span className="mt-0.5 text-xs font-medium text-slate-600 sm:text-sm">
                {metric.label}
              </span>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

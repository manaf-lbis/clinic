"use client";

import { CheckCircle2, Star } from "lucide-react";
import { MotionReveal } from "@/components/motion-reveal";
import { REVIEWS } from "@/lib/clinic-data";

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="scroll-mt-16 border-t border-slate-200/70 bg-[#F8FAFC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Patient Reviews
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Trusted by 3,200+ Patients
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] sm:text-sm">
              <span className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </span>
              <span>4.9 / 5 on Google</span>
            </div>
          </div>
        </MotionReveal>

        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {REVIEWS.map((review, idx) => (
            <MotionReveal
              key={review.name}
              delay={idx * 0.04}
              className="w-[82%] shrink-0 snap-center rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 md:w-auto md:shrink"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex text-amber-400">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-[11px] font-medium text-slate-500">
                  {review.treatment}
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                &ldquo;{review.quote}&rdquo;
              </p>

              <div className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-3">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                <span className="text-xs font-semibold text-[#0F172A] sm:text-sm">
                  {review.name}
                </span>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

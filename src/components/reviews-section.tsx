"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { MotionReveal, ScrollLinkedSection } from "@/components/motion-reveal";
import { REVIEWS } from "@/lib/clinic-data";

export function ReviewsSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const currentReview = REVIEWS[activeSlide];

  const handlePrev = () =>
    setActiveSlide((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  const handleNext = () =>
    setActiveSlide((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));

  return (
    <section
      id="reviews"
      className="scroll-mt-16 border-b border-slate-200/70 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollLinkedSection>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                Reviews
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.025em] text-slate-900 sm:text-2xl lg:text-[1.75rem]">
                Trusted by 3,200+ patients
              </h2>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 sm:text-sm">
              <span className="flex text-amber-400" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </span>
              <span>4.9 / 5 on Google</span>
            </div>
          </div>
        </ScrollLinkedSection>

        {/* Mobile: Clean single-card interactive review slider with 44px controls */}
        <div className="mt-6 md:hidden">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F5F7FA]/70 p-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview.name}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -18 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex text-amber-400" aria-label={`${currentReview.rating} out of 5 stars`}>
                    {Array.from({ length: currentReview.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/70">
                    {currentReview.treatment}
                  </span>
                </div>

                <p className="mt-4 min-h-[72px] text-sm leading-relaxed text-slate-700">
                  &ldquo;{currentReview.quote}&rdquo;
                </p>

                <div className="mt-4 flex items-center gap-1.5 border-t border-slate-200/70 pt-3.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
                  <span className="text-xs font-semibold text-slate-900">
                    {currentReview.name}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    • Verified Visit
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Review slides">
              {REVIEWS.map((review, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={review.name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View review by ${review.name}`}
                    onClick={() => setActiveSlide(idx)}
                    className="py-2 px-1 cursor-pointer"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all ${
                        isActive ? "w-5 bg-teal-600" : "w-1.5 bg-slate-300"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous review"
                onClick={handlePrev}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 active:bg-slate-50 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next review"
                onClick={handleNext}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 active:bg-slate-50 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop: 3-column staggered scroll-reveal grid */}
        <div className="mt-8 hidden md:grid md:grid-cols-3 md:items-stretch md:gap-6">
          {REVIEWS.map((review, idx) => (
            <MotionReveal
              key={review.name}
              delay={idx * 0.08}
              className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-[#F5F7FA]/60 p-6 transition-colors hover:border-teal-500/30 hover:bg-white"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex text-amber-400" aria-hidden="true">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-[11px] font-medium text-slate-500">
                  {review.treatment}
                </span>
              </div>

              <p className="mt-3.5 flex-1 text-sm leading-relaxed text-slate-600">
                &ldquo;{review.quote}&rdquo;
              </p>

              <div className="mt-5 flex items-center gap-1.5 border-t border-slate-200/70 pt-3.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                <span className="text-sm font-semibold text-slate-900">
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

"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Star } from "lucide-react";
import { MotionReveal, ScrollLinkedSection } from "@/components/motion-reveal";
import { REVIEWS } from "@/lib/clinic-data";

export function ReviewsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / REVIEWS.length;
    const index = Math.round(el.scrollLeft / cardWidth);
    setActiveSlide(Math.min(Math.max(index, 0), REVIEWS.length - 1));
  };

  const scrollToSlide = (index: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
    setActiveSlide(index);
  };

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
              <span className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </span>
              <span>4.9 / 5 on Google</span>
            </div>
          </div>
        </ScrollLinkedSection>

        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:items-stretch md:gap-5 md:overflow-visible md:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {REVIEWS.map((review, idx) => (
            <MotionReveal
              key={review.name}
              delay={idx * 0.06}
              className="flex w-[86%] shrink-0 snap-center flex-col rounded-2xl border border-slate-200/80 bg-[#F5F7FA]/60 p-5 transition-colors hover:border-teal-500/30 hover:bg-white sm:p-6 md:h-full md:w-auto md:shrink"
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

              <p className="mt-3.5 flex-1 text-sm leading-relaxed text-slate-600">
                &ldquo;{review.quote}&rdquo;
              </p>

              <div className="mt-5 flex items-center gap-1.5 border-t border-slate-200/70 pt-3.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                <span className="text-xs font-semibold text-slate-900 sm:text-sm">
                  {review.name}
                </span>
              </div>
            </MotionReveal>
          ))}
        </div>

        {/* Mobile carousel pagination indicators */}
        <div
          className="mt-4 flex items-center justify-center gap-2 md:hidden"
          role="tablist"
          aria-label="Review slides"
        >
          {REVIEWS.map((review, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={review.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View review by ${review.name}`}
                onClick={() => scrollToSlide(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  isActive
                    ? "w-5 bg-teal-600"
                    : "w-1.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

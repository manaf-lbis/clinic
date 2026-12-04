"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionReveal } from "@/components/motion-reveal";
import { buildWhatsAppUrl } from "@/lib/clinic-data";

const CARE_SLIDES = [
  {
    id: "transparent",
    tag: "Written Estimate First",
    title: "Zero Surprise Bills",
    point: "Know the exact treatment cost before we start.",
    image: "/images/hero-clinic.jpg",
  },
  {
    id: "gentle",
    tag: "Doctor-Led Care",
    title: "Calm, Gentle Hands",
    point: "12+ years of patient-first dental & skin care.",
    image: "/images/dr-meera-nair.jpg",
  },
  {
    id: "zero-wait",
    tag: "WhatsApp Priority",
    title: "Walk In, Zero Wait",
    point: "Your chair & specialist are ready at your slot time.",
    image: "/images/hero-clinic.jpg",
  },
];

export function TransformationsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = CARE_SLIDES[activeIndex];

  return (
    <section className="border-t border-slate-200/70 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <MotionReveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Inside AuraCare
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Care Built Around Comfort
              </h2>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === 0 ? CARE_SLIDES.length - 1 : prev - 1
                  )
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#0F172A] hover:border-[#0D9488] hover:text-[#0D9488] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % CARE_SLIDES.length)
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#0F172A] hover:border-[#0D9488] hover:text-[#0D9488] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Mobile: Clean swipeable photo strip without heavy card frames */}
          <div className="mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 md:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CARE_SLIDES.map((slide) => (
              <div
                key={slide.id}
                className="w-[78%] shrink-0 snap-center"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#0D9488]">
                  {slide.tag}
                </p>
                <h3 className="mt-0.5 text-base font-bold text-[#0F172A]">
                  {slide.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">{slide.point}</p>
              </div>
            ))}
          </div>

          {/* Desktop: Clean borderless editorial split */}
          <div className="mt-6 hidden items-center gap-10 md:grid md:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-slate-100 md:col-span-7">
              <Image
                src={current.image}
                alt={current.title}
                fill
                className="object-cover object-top"
              />
            </div>

            <div className="md:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                {current.tag}
              </p>
              <h3 className="mt-2 text-2xl font-extrabold text-[#0F172A]">
                {current.title}
              </h3>
              <p className="mt-2 text-base text-slate-600">{current.point}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {CARE_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? "bg-[#0D9488] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {s.title}
                  </button>
                ))}
              </div>

              <Button asChild variant="whatsapp" size="default" className="mt-6">
                <a
                  href={buildWhatsAppUrl(
                    "Hi AuraCare, I would like to book a consultation."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Book on WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

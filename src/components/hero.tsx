"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Button } from "@/components/ui/button";

const HERO_SCREENS = [
  {
    id: "clinic-suite",
    alt: "AuraCare Clinic modern dental and skin consultation suite",
    image: "/images/hero-clinic.jpg",
  },
  {
    id: "specialist",
    alt: "Dr. Meera Nair, Chief Specialist at AuraCare Clinic",
    image: "/images/dr-meera-nair.jpg",
  },
];

const SLIDE_DURATION_MS = 4500;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Balanced parallax inside overflow-hidden frame with overscan scale so edges never expose background
  const innerImageY = useTransform(scrollYProgress, [0, 1], [-10, 14]);
  const innerImageScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.12]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SCREENS.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SCREENS[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-teal-50/50 via-white to-white pt-5 pb-10 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-5 sm:gap-10 sm:px-8 md:grid-cols-12 md:gap-10 lg:gap-14">
        {/* Copy Column (Left on md/lg+) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="md:order-1 md:col-span-6"
        >
          <h1 className="text-[1.625rem] leading-[1.18] font-semibold tracking-[-0.03em] text-balance text-slate-900 sm:text-4xl lg:text-[3rem] lg:leading-[1.1]">
            Modern Dental &amp; Skin Care with{" "}
            <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Zero Waiting.
            </span>
          </h1>

          <p className="mt-2.5 max-w-lg text-[13.5px] leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
            US-FDA approved treatments led by Dr. Meera Nair. Upfront written
            pricing and same-day appointments in Kochi.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
            <Button asChild size="default" className="sm:h-11 sm:px-6">
              <a href="#book">Book Appointment</a>
            </Button>

            <a
              href="#treatments"
              className="group inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-slate-700 transition-colors hover:text-teal-700 sm:text-sm"
            >
              <span>Explore Treatments</span>
              <ArrowRight className="h-3.5 w-3.5 text-teal-600 transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4" />
            </a>
          </div>

          {/* Clean desktop balance strip — hidden on mobile to keep mobile compact above the fold */}
          <div className="mt-9 hidden grid-cols-3 gap-6 border-t border-slate-200/80 pt-6 sm:grid">
            <div>
              <p className="text-sm font-semibold text-slate-900">₹400</p>
              <p className="mt-0.5 text-xs text-slate-500">
                Specialist Checkup
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">US-FDA</p>
              <p className="mt-0.5 text-xs text-slate-500">
                Certified Lasers
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">0% EMI</p>
              <p className="mt-0.5 text-xs text-slate-500">
                Aligners &amp; Implants
              </p>
            </div>
          </div>
        </motion.div>

        {/* Visual Column (Right on md/lg+) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
          className="md:order-2 md:col-span-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-100 shadow-lg shadow-slate-900/5 sm:aspect-[4/3] lg:aspect-[5/4] lg:rounded-3xl">
            <motion.div
              style={{ y: innerImageY, scale: innerImageScale }}
              className="h-full w-full will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={current.image}
                    alt={current.alt}
                    fill
                    priority
                    className="object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-18 bg-gradient-to-t from-slate-950/55 to-transparent"
            />

            <div className="absolute inset-x-4 bottom-3.5 z-20 grid grid-cols-2 gap-2 sm:inset-x-5 sm:bottom-4">
              {HERO_SCREENS.map((screen, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    aria-label={`View slide ${idx + 1}`}
                    onClick={() => {
                      setPaused(true);
                      setActiveIndex(idx);
                    }}
                    className="h-1 overflow-hidden rounded-full bg-white/35 cursor-pointer"
                  >
                    {isActive && (
                      <motion.div
                        key={`${screen.id}-${paused ? "paused" : "play"}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{
                          duration: paused ? 0.2 : SLIDE_DURATION_MS / 1000,
                          ease: "linear",
                        }}
                        className="h-full rounded-full bg-white"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { HERO_WHATSAPP_URL } from "@/lib/clinic-data";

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

const SLIDE_DURATION_MS = 4000;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SCREENS.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SCREENS[activeIndex];

  return (
    <section className="bg-white pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Clean Copy & Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-semibold text-[#0D9488] sm:text-sm">
            ★ 4.9/5 Google Rating • 3,200+ Happy Patients
          </p>

          <h1 className="mt-2.5 text-[1.75rem] leading-[1.16] font-extrabold tracking-tight text-[#0F172A] sm:mt-3 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            Painless Dental &amp; Skin Care with Transparent Pricing.
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
            US-FDA approved care on MG Road. Zero wait with WhatsApp booking.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={HERO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Book WhatsApp Slot</span>
              </a>
            </Button>

            <a
              href="#treatments"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#0D9488]"
            >
              <span>Treatments</span>
              <ArrowRight className="h-4 w-4 text-[#0D9488]" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Clean, Uncluttered Swiggy-Style Sliding Photo Screen */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="lg:col-span-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-lg shadow-slate-900/5 sm:aspect-[4/3]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 32, scale: 1.03 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -24, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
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

            {/* Minimal progress bars at bottom — zero text or badges cluttering the photo */}
            <div className="absolute inset-x-4 bottom-3.5 z-10 grid grid-cols-2 gap-2 sm:inset-x-6 sm:bottom-4">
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
                    className="h-1.5 overflow-hidden rounded-full bg-white/40 backdrop-blur-xs cursor-pointer"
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

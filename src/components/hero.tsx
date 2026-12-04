"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { HERO_WHATSAPP_URL } from "@/lib/clinic-data";

const HERO_SCREENS = [
  {
    id: "transparent",
    tag: "Written Estimate First",
    title: "Zero Surprise Bills",
    point: "Know the exact treatment cost before we start.",
    image: "/images/hero-clinic.jpg",
    badge: "🟢 Today, 4:30 PM",
  },
  {
    id: "gentle",
    tag: "Doctor-Led Care",
    title: "Calm, Gentle Hands",
    point: "12+ years of patient-first dental & skin care.",
    image: "/images/dr-meera-nair.jpg",
    badge: "🛡️ 100% Painless",
  },
  {
    id: "zero-wait",
    tag: "WhatsApp Priority",
    title: "Walk In, Zero Wait",
    point: "Your chair & specialist are ready at your slot time.",
    image: "/images/hero-clinic.jpg",
    badge: "⚡ 2-Min Confirmation",
  },
];

const SLIDE_DURATION_MS = 4200;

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
        {/* Left Column: Crisp Editorial Copy & Sleek CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="lg:col-span-6"
        >
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D9488] sm:text-sm">
            <span>★ 4.9/5 Google Rating</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600">3,200+ Happy Patients</span>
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

        {/* Right Column: Swiggy-Style Animated "Inside AuraCare" Image Screen */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.06 }}
          className="lg:col-span-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-3xl bg-slate-100 shadow-lg shadow-slate-900/5">
            {/* Animated Image Screen */}
            <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[4/3]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 28, scale: 1.03 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -24, scale: 0.98 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    priority
                    className="object-cover object-top"
                  />
                  {/* Subtle bottom gradient for crisp text legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Top-left live status pill */}
              <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#0F172A] shadow-sm backdrop-blur-md sm:top-4 sm:left-4 sm:px-3.5 sm:py-1.5 sm:text-xs">
                <span>{current.badge}</span>
              </div>

              {/* Swiggy-style bottom animated caption & progress bars */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-teal-300 sm:text-xs">
                      Inside AuraCare • {current.tag}
                    </p>
                    <h2 className="mt-0.5 text-lg font-extrabold text-white sm:text-2xl">
                      {current.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-200 sm:text-sm">
                      {current.point}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Story-style interactive progress pills */}
                <div className="mt-3.5 grid grid-cols-3 gap-2">
                  {HERO_SCREENS.map((screen, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={screen.id}
                        type="button"
                        aria-label={`Show ${screen.title}`}
                        onClick={() => {
                          setPaused(true);
                          setActiveIndex(idx);
                        }}
                        className="group relative h-1.5 overflow-hidden rounded-full bg-white/30 cursor-pointer"
                      >
                        {isActive && (
                          <motion.div
                            key={`${screen.id}-${paused ? "paused" : "play"}`}
                            initial={{ width: "0%" }}
                            animate={{ width: paused ? "100%" : "100%" }}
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
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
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

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0.4,
    scale: 1.02,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-35%" : "35%",
    opacity: 0,
    scale: 0.97,
  }),
};

export function Hero() {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([
    0, 1,
  ]);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % HERO_SCREENS.length, 1]);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const paginate = (newDirection: number) => {
    setPaused(true);
    setSlide(([prev]) => [
      (prev + newDirection + HERO_SCREENS.length) % HERO_SCREENS.length,
      newDirection,
    ]);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      paginate(1);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      paginate(-1);
    }
  };

  const current = HERO_SCREENS[activeIndex];

  return (
    <section className="bg-white pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-5 sm:px-8 md:grid-cols-12 md:gap-10 lg:gap-14">
        {/* Left Column: Clean Copy & Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-6"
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
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book WhatsApp Slot</span>
              </a>
            </Button>

            <a
              href="#treatments"
              className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#0D9488]"
            >
              <span>Treatments</span>
              <ArrowRight className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Gesture-Controlled Swiggy-Style Sliding Photo Screen */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="md:col-span-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-lg shadow-slate-900/5 sm:aspect-[4/3]">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={current.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 320, damping: 32 },
                  opacity: { duration: 0.25 },
                  scale: { duration: 0.32 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragStart={() => setPaused(true)}
                onDragEnd={handleDragEnd}
                className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
              >
                <Image
                  src={current.image}
                  alt={current.alt}
                  fill
                  priority
                  draggable={false}
                  className="pointer-events-none select-none object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>

            {/* Expanded tap-target progress bars at bottom */}
            <div className="absolute inset-x-4 bottom-1 z-10 grid grid-cols-2 gap-2 sm:inset-x-6 sm:bottom-2">
              {HERO_SCREENS.map((screen, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    aria-label={`View slide ${idx + 1}`}
                    aria-pressed={isActive}
                    onClick={() => {
                      setPaused(true);
                      setSlide([idx, idx > activeIndex ? 1 : -1]);
                    }}
                    className="py-3 cursor-pointer"
                  >
                    <span className="block h-1.5 overflow-hidden rounded-full bg-white/40 backdrop-blur-xs">
                      {isActive && (
                        <motion.span
                          key={`${screen.id}-${paused ? "paused" : "play"}`}
                          initial={{ width: paused ? "100%" : "0%" }}
                          animate={{ width: "100%" }}
                          transition={{
                            duration: paused ? 0.15 : SLIDE_DURATION_MS / 1000,
                            ease: "linear",
                          }}
                          className="block h-full rounded-full bg-white"
                        />
                      )}
                    </span>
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

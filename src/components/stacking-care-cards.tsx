"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Clock, HeartHandshake, ShieldCheck } from "lucide-react";

const STACK_CARDS = [
  {
    step: "01",
    tag: "Transparent Pricing",
    title: "Written Estimate Before We Start",
    description:
      "Every consultation ends with a clear, itemized cost breakdown—zero hidden lab fees or surprise add-ons.",
    bg: "bg-white",
    accent: "text-[#0D9488]",
    badgeBg: "bg-teal-50 text-[#0D9488]",
    icon: ShieldCheck,
  },
  {
    step: "02",
    tag: "Gentle Specialists",
    title: "Painless US-FDA Technology",
    description:
      "Topical numbing, rotary micro-endodontics, and cold-tip lasers keep every dental & skin session calm and comfortable.",
    bg: "bg-[#F8FAFC]",
    accent: "text-[#0D9488]",
    badgeBg: "bg-teal-50 text-[#0D9488]",
    icon: HeartHandshake,
  },
  {
    step: "03",
    tag: "WhatsApp Priority",
    title: "Zero Waiting Room Delays",
    description:
      "Confirm your slot on WhatsApp in 2 minutes. Your treatment suite and specialist are ready when you arrive.",
    bg: "bg-[#0F172A] text-white",
    accent: "text-teal-300",
    badgeBg: "bg-white/10 text-teal-200",
    icon: Clock,
    dark: true,
  },
];

function StackCardItem({
  card,
  index,
  total,
  progress,
}: {
  card: (typeof STACK_CARDS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const Icon = card.icon;
  const targetScale = 1 - (total - 1 - index) * 0.045;
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const topOffset = 84 + index * 18;

  return (
    <div
      className="sticky mb-6 last:mb-0"
      style={{ top: `${topOffset}px` }}
    >
      <motion.div
        style={{ scale }}
        className={`origin-top rounded-3xl border p-6 shadow-lg shadow-slate-900/5 sm:p-8 ${
          card.dark
            ? "border-slate-800 bg-[#0F172A] text-white"
            : "border-slate-200/90 " + card.bg
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${card.badgeBg}`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{card.tag}</span>
          </span>
          <span
            className={`text-xs font-bold tracking-widest ${
              card.dark ? "text-slate-400" : "text-slate-400"
            }`}
          >
            {card.step}
          </span>
        </div>

        <h3
          className={`mt-4 text-xl font-extrabold tracking-tight sm:text-2xl ${
            card.dark ? "text-white" : "text-[#0F172A]"
          }`}
        >
          {card.title}
        </h3>
        <p
          className={`mt-2 max-w-2xl text-sm leading-relaxed sm:text-base ${
            card.dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {card.description}
        </p>
      </motion.div>
    </div>
  );
}

export function StackingCareCards() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section className="border-b border-slate-200/70 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
            The AuraCare Standard
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            Three Promises on Every Visit
          </h2>
        </div>

        <div ref={containerRef} className="relative pb-6">
          {STACK_CARDS.map((card, idx) => (
            <StackCardItem
              key={card.step}
              card={card}
              index={idx}
              total={STACK_CARDS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

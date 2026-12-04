"use client";

import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { HERO_WHATSAPP_URL } from "@/lib/clinic-data";

export function Hero() {
  return (
    <section className="bg-white pt-8 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Editorial Typography & Sleek Actions */}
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

          {/* Compact inline CTA row even on mobile — no giant stacked blocks */}
          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7">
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

        {/* Right Column: Clean, Borderless Editorial Photo + Subtle Status Pills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.06 }}
          className="lg:col-span-6"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100 sm:aspect-[4/3] sm:rounded-3xl">
            <Image
              src="/images/hero-clinic.jpg"
              alt="AuraCare Clinic modern dental and skin consultation room"
              fill
              priority
              className="object-cover"
            />

            <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#0F172A] shadow-sm backdrop-blur-md sm:top-4 sm:left-4 sm:px-3.5 sm:py-1.5 sm:text-xs">
              <span>🟢 Today, 4:30 PM</span>
            </div>

            <div className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#0F172A] shadow-sm backdrop-blur-md sm:right-4 sm:bottom-4 sm:px-3.5 sm:py-1.5 sm:text-xs">
              <span>🛡️ 100% Painless</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

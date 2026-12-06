"use client";

import Image from "next/image";
import {
  Award,
  CheckCircle2,
  Languages,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollLinkedSection, ScrollParallax } from "@/components/motion-reveal";
import { buildWhatsAppUrl } from "@/lib/clinic-data";

const SPECIALTIES = [
  "Smile Design",
  "Painless Root Canal",
  "Clinical Dermatology",
];

export function DoctorProfile() {
  const doctorWhatsAppUrl = buildWhatsAppUrl(
    "Hi Dr. Meera Nair, I have a question about a dental/skin treatment at AuraCare Clinic."
  );

  return (
    <section
      id="doctors"
      className="scroll-mt-16 overflow-hidden border-b border-slate-200/70 bg-[#F5F7FA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollLinkedSection>
          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-12">
              {/* Desktop Portrait */}
              <div className="hidden md:col-span-5 md:block">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC]">
                  <ScrollParallax offsetY={20} className="h-full w-full">
                    <Image
                      src="/images/dr-meera-nair.jpg"
                      alt="Dr. Meera Nair, Chief Dental & Skin Specialist at AuraCare Clinic"
                      fill
                      className="object-cover object-top"
                    />
                  </ScrollParallax>
                </div>
              </div>

              {/* Specialist Details */}
              <div className="md:col-span-7">
                {/* Mobile Compact Specialist Header (Photo + Title side-by-side) */}
                <div className="flex items-center gap-4 md:block">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] md:hidden">
                    <Image
                      src="/images/dr-meera-nair.jpg"
                      alt="Dr. Meera Nair"
                      fill
                      className="object-cover object-top"
                    />
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#0D9488]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      <span>Chief Specialist</span>
                    </span>
                    <h2 className="mt-1.5 text-lg font-bold tracking-[-0.02em] text-slate-900 sm:text-2xl lg:text-[1.75rem]">
                      Dr. Meera Nair, MDS / MD
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-slate-600 sm:text-sm">
                      Cosmetic Dentistry &amp; Clinical Dermatology
                    </p>
                  </div>
                </div>

                {/* Specialty tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {SPECIALTIES.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-[11px] font-medium text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <blockquote className="mt-4 border-l-2 border-[#0D9488] pl-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  &ldquo;Great care should never feel rushed. We listen first,
                  explain every option transparently, and treat with gentle
                  precision.&rdquo;
                </blockquote>

                {/* Structured Credential Tiles */}
                <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
                  <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-slate-200/70">
                    <Award
                      className="h-3.5 w-3.5 text-[#0D9488]"
                      aria-hidden="true"
                    />
                    <p className="mt-1.5 text-[10px] font-medium text-slate-500 sm:text-xs">
                      Experience
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-slate-900 sm:text-sm">
                      12+ Years
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-slate-200/70">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-[#0D9488]"
                      aria-hidden="true"
                    />
                    <p className="mt-1.5 text-[10px] font-medium text-slate-500 sm:text-xs">
                      Reg. No.
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-slate-900 sm:text-sm">
                      KSDC-14892
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F8FAFC] p-3 ring-1 ring-slate-200/70">
                    <Languages
                      className="h-3.5 w-3.5 text-[#0D9488]"
                      aria-hidden="true"
                    />
                    <p className="mt-1.5 text-[10px] font-medium text-slate-500 sm:text-xs">
                      Languages
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-slate-900 sm:text-sm">
                      EN, ML, HI
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <Button
                    asChild
                    variant="whatsapp"
                    size="lg"
                    className="min-h-[44px] w-full sm:w-auto"
                  >
                    <a
                      href={doctorWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Ask Dr. Meera on WhatsApp</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </ScrollLinkedSection>
      </div>
    </section>
  );
}

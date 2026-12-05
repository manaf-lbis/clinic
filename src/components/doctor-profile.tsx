"use client";

import Image from "next/image";
import { Award, Languages, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionReveal } from "@/components/motion-reveal";
import { buildWhatsAppUrl } from "@/lib/clinic-data";

export function DoctorProfile() {
  const doctorWhatsAppUrl = buildWhatsAppUrl(
    "Hi Dr. Meera Nair, I have a question about a dental/skin treatment at AuraCare Clinic."
  );

  return (
    <section
      id="doctors"
      className="scroll-mt-16 border-t border-slate-200/70 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <MotionReveal>
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
            {/* Portrait */}
            <div className="md:col-span-5">
              <div className="relative mx-auto aspect-[4/5] max-w-[260px] overflow-hidden rounded-3xl bg-slate-100 shadow-md shadow-slate-900/5 md:max-w-none">
                <Image
                  src="/images/dr-meera-nair.jpg"
                  alt="Dr. Meera Nair, Chief Dental & Skin Specialist at AuraCare Clinic"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Structured Specialist Info */}
            <div className="md:col-span-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Chief Specialist
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Dr. Meera Nair, MDS / MD
              </h2>
              <p className="mt-1.5 text-sm font-medium text-slate-600 sm:text-base">
                Cosmetic Dentistry &amp; Clinical Dermatology
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
                  <Award className="h-4 w-4 text-[#0D9488]" />
                  <p className="mt-2 text-xs font-medium text-slate-500">
                    Experience
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#0F172A]">
                    12+ Years
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
                  <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                  <p className="mt-2 text-xs font-medium text-slate-500">
                    Reg. Number
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#0F172A]">
                    KSDC-14892
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
                  <Languages className="h-4 w-4 text-[#0D9488]" />
                  <p className="mt-2 text-xs font-medium text-slate-500">
                    Languages
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#0F172A]">
                    EN, ML, HI
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Button asChild variant="whatsapp" size="default">
                  <a
                    href={doctorWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Ask Doctor on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

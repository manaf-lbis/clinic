"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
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
            <div className="md:col-span-4">
              <div className="relative mx-auto aspect-[3/4] max-w-[220px] overflow-hidden rounded-2xl bg-slate-100 md:max-w-none">
                <Image
                  src="/images/dr-meera-nair.jpg"
                  alt="Dr. Meera Nair, Chief Dental & Skin Specialist at AuraCare Clinic"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="text-center md:col-span-8 md:text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Chief Specialist
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Dr. Meera Nair, MDS / MD
              </h2>
              <p className="mt-1 text-sm font-medium text-slate-600 sm:text-base">
                Lead Aesthetic Dentist &amp; Clinical Cosmetologist
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-y border-slate-200/80 py-3 text-xs font-medium text-slate-700 md:justify-start sm:text-sm">
                <span>12+ Years Experience</span>
                <span className="text-slate-300">•</span>
                <span>Reg. KSDC-14892 / MCI-40219</span>
                <span className="text-slate-300">•</span>
                <span>English, Malayalam, Hindi</span>
              </div>

              <div className="mt-5">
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

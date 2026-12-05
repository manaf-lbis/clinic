"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollLinkedSection, ScrollParallax } from "@/components/motion-reveal";
import { buildWhatsAppUrl } from "@/lib/clinic-data";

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
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-14">
            {/* Portrait */}
            <div className="md:col-span-5">
              <div className="relative mx-auto aspect-[4/5] max-w-[260px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm md:max-w-none">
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

            {/* Info */}
            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                Lead Specialist
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.025em] text-slate-900 sm:text-2xl lg:text-[1.75rem]">
                Dr. Meera Nair, MDS / MD
              </h2>
              <p className="mt-1 text-sm font-medium text-slate-600">
                Cosmetic Dentistry &amp; Clinical Dermatology
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
                &ldquo;Great care should never feel rushed or clinical. We listen
                first, explain every option transparently, and treat with gentle
                precision.&rdquo;
              </p>

              <div className="mt-6 grid grid-cols-3 gap-4 border-y border-slate-200/80 py-4">
                <div>
                  <p className="text-xs text-slate-500">Experience</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    12+ Years
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Registration</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    KSDC-14892
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Languages</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    EN, ML, HI
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Button asChild size="default" variant="outline">
                  <a
                    href={doctorWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Ask Dr. Meera on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 text-teal-600" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </ScrollLinkedSection>
      </div>
    </section>
  );
}

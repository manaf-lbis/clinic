"use client";

import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MotionReveal } from "@/components/motion-reveal";
import { CLINIC_PHONE_DISPLAY, CLINIC_PHONE_TEL, FAQS } from "@/lib/clinic-data";

export function FaqLocation() {
  return (
    <section
      id="location"
      className="scroll-mt-16 border-t border-slate-200/70 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Clean Hairline FAQ Accordion */}
          <div className="lg:col-span-6">
            <MotionReveal>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                FAQ
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Common Questions
              </h2>

              <Accordion
                type="single"
                collapsible
                defaultValue="item-0"
                className="mt-4 border-t border-slate-200/80"
              >
                {FAQS.map((faq, idx) => (
                  <AccordionItem key={faq.question} value={`item-${idx}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </MotionReveal>
          </div>

          {/* Right Column: Clean Address & Directions */}
          <div className="lg:col-span-6">
            <MotionReveal delay={0.06}>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Location
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Visit AuraCare Clinic
              </h2>

              <div className="mt-4 space-y-3.5 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A]">
                      2nd Floor, Emerald Square, MG Road
                    </p>
                    <p className="text-xs text-slate-600 sm:text-sm">
                      Near Metro Pillar 412, Kochi, Kerala 682016
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <p className="text-sm font-medium text-[#0F172A]">
                    Mon–Sat: 9:30 AM – 8:00 PM
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#0D9488]" />
                  <a
                    href={CLINIC_PHONE_TEL}
                    className="text-sm font-semibold text-[#0F172A] hover:text-[#0D9488]"
                  >
                    {CLINIC_PHONE_DISPLAY}
                  </a>
                </div>

                <div className="pt-1">
                  <Button asChild size="default" variant="outline">
                    <a
                      href="https://maps.google.com/?q=MG+Road+Kochi"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Navigation className="h-4 w-4 text-[#0D9488]" />
                      <span>Get Google Maps Directions</span>
                    </a>
                  </Button>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

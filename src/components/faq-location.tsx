"use client";

import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ScrollLinkedSection } from "@/components/motion-reveal";
import { CLINIC_PHONE_DISPLAY, CLINIC_PHONE_TEL, FAQS } from "@/lib/clinic-data";

export function FaqLocation() {
  return (
    <section id="location" className="scroll-mt-16 bg-[#F5F7FA] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: FAQ */}
          <div className="lg:col-span-6">
            <ScrollLinkedSection>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                FAQ
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.025em] text-slate-900 sm:text-2xl lg:text-[1.75rem]">
                Common questions
              </h2>

              <Accordion
                type="single"
                collapsible
                defaultValue="item-0"
                className="mt-5 border-t border-slate-200/80"
              >
                {FAQS.map((faq, idx) => (
                  <AccordionItem key={faq.question} value={`item-${idx}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </ScrollLinkedSection>
          </div>

          {/* Right Column: Location */}
          <div className="lg:col-span-6">
            <ScrollLinkedSection>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                Location
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.025em] text-slate-900 sm:text-2xl lg:text-[1.75rem]">
                Visit AuraCare Clinic
              </h2>

              <div className="mt-5 space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-slate-500">Address</p>
                    <p className="mt-0.5 text-sm font-medium text-slate-900">
                      2nd Floor, Emerald Square, MG Road
                    </p>
                    <p className="text-xs text-slate-600">
                      Near Metro Pillar 412, Kochi 682016
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Hours &amp; Phone</p>
                    <p className="mt-0.5 text-sm font-medium text-slate-900">
                      Mon–Sat · 9:30 AM – 8:00 PM
                    </p>
                    <a
                      href={CLINIC_PHONE_TEL}
                      className="text-xs font-medium text-teal-700 hover:underline"
                    >
                      {CLINIC_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100">
                  <iframe
                    title="AuraCare Clinic Location on MG Road, Kochi"
                    src="https://maps.google.com/maps?q=MG+Road,Kochi,Kerala&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-40 w-full border-0"
                  />
                </div>

                <div>
                  <Button asChild size="default" variant="outline">
                    <a
                      href="https://maps.google.com/?q=MG+Road+Kochi"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="h-4 w-4 text-teal-600" />
                    </a>
                  </Button>
                </div>
              </div>
            </ScrollLinkedSection>
          </div>
        </div>
      </div>
    </section>
  );
}

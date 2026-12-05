"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollLinkedSection } from "@/components/motion-reveal";
import { TREATMENTS, buildWhatsAppUrl } from "@/lib/clinic-data";

export function BookingCard() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState(TREATMENTS[0].name);
  const [preferredTime, setPreferredTime] = useState(
    "Morning (9:30 AM – 1:30 PM)"
  );
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, "");

    if (!trimmedName || !trimmedPhone) {
      setError("Please enter your full name and phone number.");
      return;
    }

    if (phoneDigits.length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    setError("");

    const message = [
      "Hi AuraCare Clinic, I would like to book an appointment.",
      `• Name: ${trimmedName}`,
      `• Phone: ${trimmedPhone}`,
      `• Treatment: ${treatment}`,
      `• Preferred Time: ${preferredTime}`,
    ].join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="book"
      className="scroll-mt-16 border-b border-slate-200/70 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollLinkedSection>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                Appointments
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.025em] text-slate-900 sm:text-2xl lg:text-[1.75rem]">
                Book your visit
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Reserve a dedicated slot with zero waiting time. Confirmations
                are sent directly on WhatsApp.
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-slate-200/80 pt-5 text-xs text-slate-600 sm:text-sm">
                {[
                  "₹400 specialist consultation with written estimate",
                  "30-minute private appointment window",
                  "Reschedule anytime on WhatsApp",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-2xl border border-slate-200/80 bg-[#F5F7FA]/70 p-5 sm:p-7"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="mb-1.5 block text-xs font-medium text-slate-900"
                    >
                      Full Name
                    </label>
                    <Input
                      id="booking-name"
                      type="text"
                      placeholder="Arjun Nair"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (error) setError("");
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="mb-1.5 block text-xs font-medium text-slate-900"
                    >
                      Phone Number
                    </label>
                    <Input
                      id="booking-phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (error) setError("");
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-900">
                    Treatment
                  </label>
                  <Select value={treatment} onValueChange={setTreatment}>
                    <SelectTrigger aria-label="Select Treatment">
                      <SelectValue placeholder="Choose a treatment" />
                    </SelectTrigger>
                    <SelectContent>
                      {TREATMENTS.map((item) => (
                        <SelectItem key={item.id} value={item.name}>
                          {item.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-900">
                    Preferred Time
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      {
                        label: "Morning",
                        sub: "9:30 AM – 1:30 PM",
                        value: "Morning (9:30 AM – 1:30 PM)",
                      },
                      {
                        label: "Evening",
                        sub: "4:00 PM – 8:00 PM",
                        value: "Evening (4:00 PM – 8:00 PM)",
                      },
                    ].map((slot) => {
                      const active = preferredTime === slot.value;
                      return (
                        <button
                          key={slot.label}
                          type="button"
                          onClick={() => setPreferredTime(slot.value)}
                          className={`flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                            active
                              ? "border-teal-600 bg-teal-50 text-slate-900"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          <span className="text-xs font-semibold sm:text-sm">
                            {slot.label}
                          </span>
                          <span className="text-[11px] text-slate-500">
                            {slot.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-600">{error}</p>
                )}

                <div className="pt-1">
                  <Button type="submit" size="lg" className="w-full">
                    <span>Confirm on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </ScrollLinkedSection>
      </div>
    </section>
  );
}

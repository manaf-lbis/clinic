"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MotionReveal } from "@/components/motion-reveal";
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

    if (!trimmedName || !trimmedPhone) {
      setError("Please enter your full name and phone number.");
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
      className="scroll-mt-16 border-t border-slate-200/70 bg-[#F8FAFC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-2xl px-5 sm:px-8">
        <MotionReveal>
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
              Priority Slot
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              Instant WhatsApp Booking
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Fill in your details to send a pre-filled WhatsApp request.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 space-y-5 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-1.5 block text-xs font-medium text-[#0F172A] sm:text-sm"
                >
                  Full Name
                </label>
                <Input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g., Arjun Nair"
                  value={fullName}
                  aria-invalid={Boolean(error && !fullName.trim())}
                  aria-describedby={error ? "booking-form-error" : undefined}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="mb-1.5 block text-xs font-medium text-[#0F172A] sm:text-sm"
                >
                  Phone Number
                </label>
                <Input
                  id="booking-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="e.g., +91 98765 43210"
                  value={phone}
                  aria-invalid={Boolean(error && !phone.trim())}
                  aria-describedby={error ? "booking-form-error" : undefined}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#0F172A] sm:text-sm">
                Select Treatment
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
              <span className="mb-1.5 block text-xs font-medium text-[#0F172A] sm:text-sm">
                Preferred Time
              </span>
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
                      aria-pressed={active}
                      onClick={() => setPreferredTime(slot.value)}
                      className={`flex min-h-[48px] flex-col items-start rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                        active
                          ? "border-[#0D9488] bg-teal-50/70 text-[#0F172A]"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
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
              <p
                id="booking-form-error"
                role="alert"
                className="text-xs font-medium text-red-600"
              >
                {error}
              </p>
            )}

            <div className="pt-1 text-center">
              <Button
                type="submit"
                variant="whatsapp"
                size="lg"
                className="min-h-[44px] w-full sm:w-auto sm:px-8"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Details on WhatsApp</span>
              </Button>
            </div>
          </form>
        </MotionReveal>
      </div>
    </section>
  );
}

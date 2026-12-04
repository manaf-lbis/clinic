"use client";

import { MessageCircle, Phone } from "lucide-react";
import { CLINIC_PHONE_TEL, HERO_WHATSAPP_URL } from "@/lib/clinic-data";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/80 bg-white/95 px-4 py-2 backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={CLINIC_PHONE_TEL}
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0F172A] active:bg-slate-50"
        >
          <Phone className="h-3.5 w-3.5 text-[#0D9488]" />
          <span>Call Clinic</span>
        </a>

        <a
          href={HERO_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-[#16A34A] px-3 text-xs font-semibold text-white active:bg-[#15803D]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp Book</span>
        </a>
      </div>
    </div>
  );
}

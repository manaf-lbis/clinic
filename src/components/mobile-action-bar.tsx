"use client";

import { MessageCircle, Phone } from "lucide-react";
import { CLINIC_PHONE_TEL, HERO_WHATSAPP_URL } from "@/lib/clinic-data";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/80 bg-white/95 px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={CLINIC_PHONE_TEL}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0F172A] active:bg-slate-50"
        >
          <Phone className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
          <span>Call Clinic</span>
        </a>

        <a
          href={HERO_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#16A34A] px-3 text-xs font-semibold text-white active:bg-[#15803D]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp Book</span>
        </a>
      </div>
    </div>
  );
}

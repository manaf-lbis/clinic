"use client";

import { ArrowUpRight, Phone } from "lucide-react";
import { CLINIC_PHONE_TEL } from "@/lib/clinic-data";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/80 bg-white/95 px-4 py-2.5 backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={CLINIC_PHONE_TEL}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 text-xs font-medium text-slate-800 active:bg-slate-50"
        >
          <Phone className="h-3.5 w-3.5 text-teal-600" />
          <span>Call</span>
        </a>

        <a
          href="#book"
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-teal-600 to-cyan-600 px-3 text-xs font-medium text-white active:opacity-90"
        >
          <span>Book Visit</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

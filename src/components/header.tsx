"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HERO_WHATSAPP_URL } from "@/lib/clinic-data";

const NAV_LINKS = [
  { label: "Treatments", href: "#treatments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-8">
        <a
          href="#"
          className="text-base font-bold tracking-tight text-[#0F172A] sm:text-lg"
        >
          AuraCare <span className="font-semibold text-[#0D9488]">Clinic</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0D9488]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button asChild variant="whatsapp" size="sm" className="min-h-[36px] sm:h-9 sm:px-4">
          <a href={HERO_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book on WhatsApp</span>
          </a>
        </Button>
      </div>

      {/* Compact mobile quick-jump strip */}
      <nav
        aria-label="Mobile section navigation"
        className="flex items-center gap-5 overflow-x-auto border-t border-slate-100 px-4 py-1.5 md:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="inline-flex min-h-[32px] shrink-0 items-center text-xs font-medium text-slate-600 active:text-[#0D9488]"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

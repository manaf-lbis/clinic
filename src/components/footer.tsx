export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] pt-8 pb-24 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <span className="text-sm font-bold tracking-tight text-[#0F172A]">
          AuraCare <span className="font-semibold text-[#0D9488]">Clinic</span>
        </span>

        <p className="text-xs text-slate-500">
          © 2026 AuraCare Clinic. All rights reserved.
        </p>

        <div className="flex items-center gap-5 text-xs font-medium text-slate-600">
          <a href="#treatments" className="hover:text-[#0D9488]">
            Treatments
          </a>
          <a href="#doctors" className="hover:text-[#0D9488]">
            Doctors
          </a>
          <a href="#location" className="hover:text-[#0D9488]">
            Location
          </a>
        </div>
      </div>
    </footer>
  );
}

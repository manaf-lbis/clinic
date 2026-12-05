export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white pt-8 pb-24 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <span className="text-sm font-bold tracking-tight text-slate-900">
          AuraCare <span className="font-medium text-teal-600">Clinic</span>
        </span>

        <p className="text-xs text-slate-500">
          © 2026 AuraCare Clinic. All rights reserved.
        </p>

        <div className="flex items-center gap-6 text-xs font-medium text-slate-600">
          <a href="#treatments" className="hover:text-teal-600">
            Treatments
          </a>
          <a href="#doctors" className="hover:text-teal-600">
            Doctor
          </a>
          <a href="#reviews" className="hover:text-teal-600">
            Reviews
          </a>
          <a href="#location" className="hover:text-teal-600">
            Location
          </a>
        </div>
      </div>
    </footer>
  );
}

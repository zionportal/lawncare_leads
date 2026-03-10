const bookingUrl =
  "https://www.homeyou.com/quotes/landscaping?api_key=792ecf797b80a5596c47b69d0f43ed465535c0d5";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold text-charcoal">Lawn Care Services Near You</p>
            <p className="mt-1 text-sm text-slate-600">Serving homeowners across the United States</p>
            <a href="tel:18444663968" className="mt-2 inline-block text-sm font-semibold text-lawn-700">
              (844) 466-3968
            </a>
          </div>

          <a
            href="tel:18444663968"
            className="inline-flex items-center justify-center rounded-full bg-lawn-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-lawn-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lawn-700"
          >
            Call Now (844) 466-3968
          </a>
        </div>

        <nav className="mt-6 flex flex-wrap gap-5 text-sm text-slate-600" aria-label="Footer links">
          <a href="/#services" className="transition hover:text-charcoal">
            Services
          </a>
          <a href="/areas-served" className="transition hover:text-charcoal">
            areas-served
          </a>
          <a href={bookingUrl} className="transition hover:text-charcoal">
            Estimate
          </a>
          <a href="tel:18444663968" className="transition hover:text-charcoal">
            Call
          </a>
        </nav>

        <p className="mt-6 text-xs text-slate-500">
          Copyright {new Date().getFullYear()} Lawn Care Services Near You. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

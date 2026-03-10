import Image from "next/image";
import MiniTestimonials from "@/components/MiniTestimonials";
import TrustChips from "@/components/TrustChips";
import { heroBackgroundImageUrl } from "@/lib/heroImage";

const bookingUrl =
  "https://www.homeyou.com/quotes/landscaping?api_key=792ecf797b80a5596c47b69d0f43ed465535c0d5";

function StarIcons() {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} className="h-3.5 w-3.5 fill-lawn-500" viewBox="0 0 20 20">
          <path d="M10 1.5 12.8 7l6 .8-4.4 4.3 1.1 6-5.5-2.9-5.5 2.9 1.1-6L1.2 7.8l6-.8L10 1.5Z" />
        </svg>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="relative overflow-hidden">
        <Image
          src={heroBackgroundImageUrl}
          alt="Freshly maintained residential lawn with clean edging"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/70 to-charcoal/55" />

        <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 md:pt-16 lg:px-8">
          <div className="grid gap-8 rounded-3xl border border-white/40 bg-white/95 p-5 shadow-card backdrop-blur-sm sm:p-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-10">
            <div className="max-w-2xl">
              <p className="inline-flex items-center rounded-full border border-lawn-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-lawn-800">
                Nationwide lawn care support
              </p>

              <h1 className="mt-4 text-3xl font-bold leading-tight text-charcoal sm:text-4xl md:text-5xl">
                Need Lawn Service Fast? Get Matched With Trusted Pros Near You.
              </h1>

              <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
                Call now for the fastest scheduling, or request a free estimate online in about a minute.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
                <p className="inline-flex items-center gap-2">
                  <StarIcons />
                  Rated highly by homeowners
                </p>
                <p className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-lawn-500" aria-hidden="true" />
                  No-obligation estimate
                </p>
              </div>

              <TrustChips />
            </div>

            <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6" aria-label="Quick conversion actions">
              <p className="inline-flex items-center rounded-full border border-lawn-200 bg-lawn-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-lawn-800">
                Fastest way to book
              </p>

              <h2 className="mt-4 text-2xl font-semibold leading-tight text-charcoal">
                Talk to a lawn care specialist now
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Get pricing guidance and availability for your yard with one quick call.
              </p>

              <a
                href="tel:18444663968"
                className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-lawn-600 px-5 py-3 text-base font-semibold text-white transition hover:bg-lawn-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lawn-700"
              >
                Call Now (844) 466-3968
              </a>

              <a
                href={bookingUrl}
                className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-charcoal transition hover:border-lawn-600 hover:text-lawn-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lawn-700"
              >
                Get Free Estimate
              </a>

              <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-lawn-500" aria-hidden="true" />
                  <span>Fast scheduling options</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-lawn-500" aria-hidden="true" />
                  <span>Upfront pricing and clear communication</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-lawn-500" aria-hidden="true" />
                  <span>Local pros matched to your project needs</span>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
        <MiniTestimonials />
      </div>
    </section>
  );
}

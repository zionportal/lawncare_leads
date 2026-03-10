import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileCallButton from "@/components/MobileCallButton";
import { heroBackgroundImageUrl } from "@/lib/heroImage";
import { locationPages } from "@/lib/locationPages";

type LocationItem = (typeof locationPages)[number];

const groupedLocations = locationPages.reduce<Record<string, LocationItem[]>>((acc, location) => {
  if (!acc[location.state]) {
    acc[location.state] = [];
  }

  acc[location.state].push(location);
  return acc;
}, {});

const orderedStates = Object.keys(groupedLocations).sort();
const bookingUrl =
  "https://www.homeyou.com/quotes/landscaping?api_key=792ecf797b80a5596c47b69d0f43ed465535c0d5";

export const metadata: Metadata = {
  title: "areas-served | Lawn Care Services Near You",
  description:
    "Browse all areas served by Lawn Care Services Near You and find your local lawn mowing and yard maintenance page."
};

export default function AreasServedPage() {
  return (
    <div className="min-h-screen bg-white pb-24 text-charcoal md:pb-0">
      <Header />

      <main>
        <section className="relative overflow-hidden border-b border-slate-200">
          <Image
            src={heroBackgroundImageUrl}
            alt="Freshly maintained residential lawn with clean edging"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/70 to-charcoal/55" />

          <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 md:pt-16 lg:px-8">
            <div className="rounded-3xl border border-white/40 bg-white/95 p-5 shadow-card backdrop-blur-sm sm:p-8">
              <h1 className="max-w-4xl text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
                Areas Served
              </h1>
              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
                Explore our service coverage and visit your city page to get matched with trusted lawn care professionals.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="tel:18444663968"
                  className="inline-flex items-center justify-center rounded-full bg-lawn-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-lawn-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lawn-700"
                >
                  Call Now (844) 466-3968
                </a>
                <a
                  href={bookingUrl}
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-charcoal transition hover:border-lawn-600 hover:text-lawn-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lawn-700"
                >
                  Get Free Estimate
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {orderedStates.map((state) => {
                const locations = [...groupedLocations[state]].sort((a, b) => a.city.localeCompare(b.city));

                return (
                  <section key={state} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <h2 className="text-xl font-semibold text-charcoal">
                      {state} ({locations.length})
                    </h2>

                    <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" aria-label={`${state} service areas`}>
                      {locations.map((location) => (
                        <li key={location.slug}>
                          <Link
                            href={`/${location.slug}`}
                            className="block rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 transition hover:border-lawn-500 hover:text-charcoal"
                          >
                            {location.cityState}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <MobileCallButton />
    </div>
  );
}

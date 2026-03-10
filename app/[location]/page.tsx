import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileCallButton from "@/components/MobileCallButton";
import { heroBackgroundImageUrl } from "@/lib/heroImage";
import { getLocationBySlug, locationSlugs } from "@/lib/locationPages";

const bookingUrl =
  "https://www.homeyou.com/quotes/landscaping?api_key=792ecf797b80a5596c47b69d0f43ed465535c0d5";

type LocationPageProps = {
  params: {
    location: string;
  };
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locationSlugs.map((location) => ({ location }));
}

export function generateMetadata({ params }: LocationPageProps): Metadata {
  const location = getLocationBySlug(params.location);

  if (!location) {
    return {};
  }

  return {
    title: `Lawn Care Services Near You in ${location.cityState} | Fast Free Estimates`,
    description: `Need lawn mowing and yard maintenance in ${location.cityState}? Call (844) 466-3968 for fast scheduling and a free estimate.`
  };
}

export default function LocationPage({ params }: LocationPageProps) {
  const location = getLocationBySlug(params.location);

  if (!location) {
    notFound();
  }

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

          <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 md:pt-16 lg:px-8">
            <div className="rounded-3xl border border-white/40 bg-white/95 p-5 shadow-card backdrop-blur-sm sm:p-8">
              <p className="inline-flex items-center rounded-full border border-lawn-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-lawn-800">
                {location.cityState}
              </p>

              <h1 className="mt-4 max-w-4xl text-3xl font-bold leading-tight text-charcoal sm:text-4xl md:text-5xl">
                Lawn Care Services Near You in {location.cityState}
              </h1>

              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
                Get matched with trusted lawn care professionals for mowing, edging, hedge trimming, weed control, and
                seasonal cleanup. Fast scheduling and reliable service for homeowners in {location.cityState}.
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

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="text-lg font-semibold text-charcoal">Fast scheduling</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Get quick response times and service options based on your project timeline.
                  </p>
                </article>
                <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="text-lg font-semibold text-charcoal">Upfront pricing</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Clear expectations and transparent lawn care pricing before work begins.
                  </p>
                </article>
                <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="text-lg font-semibold text-charcoal">Trusted professionals</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Local pros matched to your needs so your lawn gets dependable, consistent care.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <MobileCallButton />
    </div>
  );
}

const bookingUrl =
  "https://www.homeyou.com/quotes/landscaping?api_key=792ecf797b80a5596c47b69d0f43ed465535c0d5";

export default function CTASection() {
  return (
    <section className="border-b border-slate-200 bg-lawn-700">
      <div className="mx-auto max-w-6xl px-4 py-12 text-white sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold sm:text-3xl">Ready to Fix Your Lawn This Week?</h2>
        <p className="mt-3 max-w-2xl text-lawn-100">
          Call now for fast scheduling, or request a free estimate in less than a minute.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="tel:18444663968"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-base font-semibold text-lawn-800 transition hover:bg-lawn-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Call Now (844) 466-3968
          </a>
          <a
            href={bookingUrl}
            className="inline-flex items-center justify-center rounded-full border border-white/80 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Get Free Estimate
          </a>
        </div>
      </div>
    </section>
  );
}

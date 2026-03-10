const bookingUrl =
  "https://www.homeyou.com/quotes/landscaping?api_key=792ecf797b80a5596c47b69d0f43ed465535c0d5";

export default function ArticleSection() {
  return (
    <section className="border-b border-slate-200 bg-white" aria-labelledby="lawn-care-article-heading">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 id="lawn-care-article-heading" className="max-w-4xl text-2xl font-semibold text-charcoal sm:text-3xl">
          Lawn Care Services Near You: Professional Help That Delivers Lasting Results
        </h2>

        <div className="mt-6 max-w-5xl space-y-5 text-base leading-relaxed text-slate-700">
          <p>
            When homeowners search for <strong>Lawn Care Services Near You</strong>, they usually need more than someone to
            cut grass. They need a team that shows up on time, understands seasonal turf needs, and treats the property
            with care. A healthy lawn improves curb appeal, creates a better outdoor living space, and protects long-term
            property value. Professional service helps you get those results without sacrificing your weekends.
          </p>

          <p>
            Our process is built around simplicity and reliability. You can call for immediate scheduling or request a fast
            estimate online, then we match your project with qualified local professionals. From weekly mowing and edging
            to hedge trimming, cleanup, and routine yard maintenance, every visit is focused on consistency. You do not
            have to chase contractors, compare unclear pricing, or wonder when service will start. We keep communication
            clear from first contact to completed work.
          </p>

          <p>
            Choosing <strong>Lawn Care Services Near You</strong> also means choosing a plan that fits your lawn, not a
            one-size-fits-all package. Grass type, shade coverage, soil condition, and regional climate all affect how a
            yard should be maintained. A professional crew can spot stress early, prevent overgrowth, and adjust service
            timing before small issues turn into expensive repairs. That proactive approach keeps lawns greener, cleaner,
            and easier to manage throughout the year.
          </p>

          <p>
            Homeowners often tell us they want three things: dependable scheduling, fair pricing, and visible results after
            every visit. That is exactly where we focus. Service windows are designed for convenience, recommendations are
            practical, and work quality is held to a high standard. Whether your goal is a sharp front lawn for better
            first impressions or ongoing maintenance for a busy household, we make it straightforward to get dependable
            support quickly.
          </p>

          <p>
            There is also a real financial benefit to regular lawn care. Routine mowing and trimming promote healthier
            growth patterns, which can reduce the risk of bare patches, weed spread, and avoidable reseeding costs.
            Seasonal cleanup protects drainage and keeps landscape beds looking finished instead of overrun. In short,
            professional maintenance is not just cosmetic. It is a smart way to protect the time and money you have already
            invested in your home.
          </p>

          <p>
            If you are comparing options right now, choose the team that combines speed with accountability. With
            <strong> Lawn Care Services Near You</strong>, you get direct access to support, transparent expectations, and
            service matched to your property goals. Getting started takes less than a minute: call (844) 466-3968 to speak
            with a specialist or submit a free estimate request. Better lawn care is not complicated when the right
            professionals are handling it.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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
    </section>
  );
}

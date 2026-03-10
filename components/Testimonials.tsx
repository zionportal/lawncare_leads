type Testimonial = {
  initials: string;
  name: string;
  text: string;
};

const testimonials: Testimonial[] = [
  {
    initials: "CH",
    name: "C. H.",
    text: "The entire process was quick. I called in the morning and had service scheduled right away."
  },
  {
    initials: "LT",
    name: "L. T.",
    text: "Great communication and fair pricing. The lawn mowing and cleanup both looked excellent."
  },
  {
    initials: "RV",
    name: "R. V.",
    text: "Professional team, on time, and the yard has looked consistently better every visit."
  }
];

function StarRow() {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          className="h-4 w-4 fill-lawn-500"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M10 1.5 12.8 7l6 .8-4.4 4.3 1.1 6-5.5-2.9-5.5 2.9 1.1-6L1.2 7.8l6-.8L10 1.5Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-charcoal sm:text-3xl">Homeowners Trust Our Service</h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          Real feedback from customers who wanted dependable lawn care without the usual delays.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.initials} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <StarRow />
              <p className="mt-3 leading-relaxed text-slate-700">
                <span aria-hidden="true">&ldquo;</span>
                {testimonial.text}
                <span aria-hidden="true">&rdquo;</span>
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-lawn-100 text-sm font-semibold text-lawn-800">
                  {testimonial.initials}
                </div>
                <p className="text-sm font-semibold text-charcoal">{testimonial.name}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

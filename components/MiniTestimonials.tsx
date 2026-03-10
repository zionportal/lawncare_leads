type MiniTestimonial = {
  initials: string;
  text: string;
};

const miniTestimonials: MiniTestimonial[] = [
  {
    initials: "JR",
    text: "Booked on Monday and my yard looked great by Tuesday afternoon."
  },
  {
    initials: "AM",
    text: "Very easy estimate process and the pricing was clear from the start."
  },
  {
    initials: "DK",
    text: "Reliable crew and excellent lawn edging every single visit."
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

export default function MiniTestimonials() {
  return (
    <section className="mt-6" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" className="text-sm font-semibold uppercase tracking-wide text-slate-600">
        Customer Testimonials
      </h2>

      <div className="mt-3 grid gap-3 sm:grid-cols-3" aria-label="Customer testimonials">
        {miniTestimonials.map((testimonial) => (
          <article key={testimonial.initials} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            <StarRow />
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              <span aria-hidden="true">&ldquo;</span>
              {testimonial.text}
              <span aria-hidden="true">&rdquo;</span>
            </p>
            <p className="mt-2 text-xs font-semibold tracking-wide text-slate-500">{testimonial.initials}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

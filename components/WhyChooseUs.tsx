type Benefit = {
  title: string;
  description: string;
  icon: JSX.Element;
};

const iconClassName = "h-5 w-5 stroke-current";

const benefits: Benefit[] = [
  {
    title: "Fast scheduling",
    description: "Get a quick response and book service as soon as this week.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={iconClassName}>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 7v6l4 2" />
      </svg>
    )
  },
  {
    title: "Affordable pricing",
    description: "Upfront rates help you plan with confidence and no surprises.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={iconClassName}>
        <path d="M6 8h12M6 12h12M6 16h12" />
        <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
        <circle cx="16" cy="12" r="1" fill="currentColor" stroke="none" />
        <circle cx="10" cy="16" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  },
  {
    title: "Trusted professionals",
    description: "Work is handled by vetted lawn care pros focused on reliability.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={iconClassName}>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c0-3.2 2.7-5 6-5s6 1.8 6 5" />
      </svg>
    )
  },
  {
    title: "Quality work",
    description: "Attention to detail keeps your lawn sharp, clean, and consistent.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={iconClassName}>
        <path d="m4 12 5 5 11-11" />
      </svg>
    )
  }
];

export default function WhyChooseUs() {
  return (
    <section className="border-b border-slate-200 bg-slate-50/60">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-charcoal sm:text-3xl">Why Choose Us</h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          We keep the process simple so you can get quality lawn care without the hassle.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <article key={benefit.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-lawn-100 text-lawn-700">
                {benefit.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-charcoal">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

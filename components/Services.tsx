type Service = {
  name: string;
  description: string;
  icon: JSX.Element;
};

const iconClassName = "h-5 w-5 stroke-current";

const services: Service[] = [
  {
    name: "Lawn Mowing",
    description: "Consistent, clean cuts that keep your lawn healthy and polished.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={iconClassName}>
        <circle cx="7" cy="17.5" r="2.5" />
        <circle cx="17" cy="17.5" r="2.5" />
        <path d="M4.5 17.5 7 10h8l3.5 7.5M9.5 10V6h4" />
      </svg>
    )
  },
  {
    name: "Yard Maintenance",
    description: "Routine upkeep for a neat yard with less weekend work for you.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={iconClassName}>
        <path d="M12 3v18M3 12h18M6 6l12 12" />
      </svg>
    )
  },
  {
    name: "Hedge Trimming",
    description: "Sharp, even hedge lines that improve curb appeal instantly.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={iconClassName}>
        <path d="M4 7h8l8 8M6 17h4l8-8" />
        <circle cx="5" cy="7" r="1.5" />
        <circle cx="7" cy="17" r="1.5" />
      </svg>
    )
  },
  {
    name: "Lawn Edging",
    description: "Crisp borders along walkways, driveways, and landscape beds.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={iconClassName}>
        <path d="M4 7h16M7 7v10m10-10v10M4 17h16" />
      </svg>
    )
  },
  {
    name: "Weed Control",
    description: "Targeted treatments that reduce weeds and support healthy turf.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={iconClassName}>
        <path d="M12 4v16M7 10l5 3 5-3M7 16h10" />
      </svg>
    )
  },
  {
    name: "Seasonal Cleanup",
    description: "Spring and fall cleanups to keep your property tidy year-round.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={iconClassName}>
        <path d="m5 13 7-9 7 9M6 13h12v7H6z" />
      </svg>
    )
  }
];

export default function Services() {
  return (
    <section id="services" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-charcoal sm:text-3xl">Popular Lawn Care Services</h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          Choose the services you need and get matched with dependable lawn care professionals.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.name} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-lawn-100 text-lawn-700">
                {service.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-charcoal">{service.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

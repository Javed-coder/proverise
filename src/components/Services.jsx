import Reveal from "./Reveal";

const icons = {
  browser: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M3 9.5h18M6.6 7h.01M9.4 7h.01" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s6.8-5.4 6.8-10.6a6.8 6.8 0 1 0-13.6 0C5.2 15.6 12 21 12 21Z" />
      <circle cx="12" cy="10.2" r="2.6" />
    </>
  ),
  star: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m12 7.4 1.6 3.2 3.5.5-2.55 2.48.6 3.48L12 15.4l-3.15 1.66.6-3.48L6.9 11.1l3.5-.5L12 7.4Z" />
    </>
  ),
};

const services = [
  {
    icon: "browser",
    title: "Web Development",
    description:
      "A fast, modern website built to convert visitors into calls and bookings — not just look pretty.",
    points: ["Custom design, no templates", "Mobile-first & fast loading", "Built to rank on Google"],
  },
  {
    icon: "pin",
    title: "Local SEO",
    description:
      "Get found by people searching for your service in your area — before they find your competitors.",
    points: ["Keyword & location targeting", "On-page optimization", "Ongoing visibility tracking"],
  },
  {
    icon: "star",
    title: "Google Business Profile",
    description:
      "Your profile is often the first thing a customer sees. I set it up and optimize it to build instant trust.",
    points: ["Profile setup & optimization", "Review strategy", "Map pack visibility"],
  },
];

export default function Services() {
  return (
    <section id="services" className="border-t border-line py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-balance text-ink md:text-4xl">
              What I do
            </h2>
            <p className="mt-4 text-pretty text-ink-soft">
              Everything a local business needs to be found online and trusted
              on sight.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 90} className="h-full">
              <div className="h-full rounded-2xl border border-line bg-surface p-8 shadow-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lift">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-wash text-brand">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {icons[service.icon]}
                  </svg>
                </span>

                <h3 className="mt-5 text-lg font-semibold text-ink">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

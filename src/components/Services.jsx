const services = [
  {
    title: "Web Development",
    description:
      "A fast, modern website built to convert visitors into calls and bookings — not just look pretty.",
    points: ["Custom design, no templates", "Mobile-first & fast loading", "Built to rank on Google"],
  },
  {
    title: "Local SEO",
    description:
      "Get found by people searching for your service in your area — before they find your competitors.",
    points: ["Keyword & location targeting", "On-page optimization", "Ongoing visibility tracking"],
  },
  {
    title: "Google Business Profile",
    description:
      "Your profile is often the first thing a customer sees. I set it up and optimize it to build instant trust.",
    points: ["Profile setup & optimization", "Review strategy", "Map pack visibility"],
  },
];

export default function Services() {
  return (
    <section id="services" className="border-t border-line bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            What I do
          </h2>
          <p className="mt-4 text-ink-soft">
            Everything a local business needs to be found online and trusted
            on sight.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border border-line p-8 transition-colors hover:border-brand/40"
            >
              <h3 className="text-lg font-semibold text-ink">{service.title}</h3>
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
          ))}
        </div>
      </div>
    </section>
  );
}

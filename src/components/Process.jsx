const steps = [
  {
    number: "01",
    title: "We talk",
    description: "A quick call about your business, your customers, and what's not working online right now.",
  },
  {
    number: "02",
    title: "I build",
    description: "A custom website designed around how your customers actually search and decide.",
  },
  {
    number: "03",
    title: "You launch",
    description: "Live, fast, and optimized to be found — with a clear next step for every visitor.",
  },
  {
    number: "04",
    title: "We grow it",
    description: "Ongoing SEO and profile optimization so you keep showing up when it matters.",
  },
];

export default function Process() {
  return (
    <section id="process" className="border-t border-line bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            How it works
          </h2>
          <p className="mt-4 text-ink-soft">
            Simple, direct, no jargon. You'll always know what's happening.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number}>
              <span className="text-sm font-semibold text-brand">{step.number}</span>
              <h3 className="mt-2 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

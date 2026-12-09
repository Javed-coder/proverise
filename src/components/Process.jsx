import Reveal from "./Reveal";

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

/**
 * Runs on the navy band. Five near-white sections stacked in a row is what made
 * the page read as flat — this one dark beat gives the scroll a rhythm and puts
 * the palette closer to its intended 30% navy.
 */
export default function Process() {
  return (
    <section id="process" className="bg-band py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-balance text-white md:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-pretty text-white/60">
              Simple, direct, no jargon. You'll always know what's happening.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 80}>
              <span className="font-display block text-5xl leading-none font-medium text-white/15">
                {step.number}
              </span>
              <span className="mt-4 block h-px w-10 bg-white/25" />
              <h3 className="mt-4 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

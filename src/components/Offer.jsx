import Reveal from "./Reveal";

const parts = [
  {
    title: "Your website",
    points: [
      "Mobile-friendly site with a call button and a quote request form",
      "Your services, your work photos and the areas you cover",
      "Set up to show when people search for your trade in Ottawa",
    ],
  },
  {
    title: "Your Google Business Profile",
    points: [
      "Set up from scratch, or your current profile fixed",
      "Hours, services, photos and service areas filled in",
      "A simple plan for getting reviews from happy customers",
    ],
  },
];

/**
 * The one package Proverise pitches to trades. Kept separate from Services,
 * which lists capabilities; this says what a trade actually gets.
 */
export default function Offer() {
  return (
    <section id="starter" className="border-t border-line bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-medium text-brand">Starter package for Ottawa trades</span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-ink md:text-4xl">
              Your website and your Google profile, set up together.
            </h2>
            <p className="mt-4 text-pretty text-ink-soft">
              Built for contractors, plumbers, renovators, drywall, deck and
              flooring pros, and other trades. One package gets you a website
              customers trust and a Google listing that sends them to it.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {parts.map((part, i) => (
            <Reveal key={part.title} delay={i * 90} className="h-full">
              <div className="h-full rounded-2xl border border-line bg-paper p-8 shadow-card">
                <h3 className="text-lg font-semibold text-ink">{part.title}</h3>
                <ul className="mt-5 space-y-3">
                  {part.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0">
                        <path
                          d="M3.5 8.5 L6.5 11.5 L12.5 4.5"
                          fill="none"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="stroke-accent"
                        />
                      </svg>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <div className="mt-10 text-center">
            <a
              href="#contact"
              className="inline-block rounded-full bg-brand px-7 py-3.5 text-sm font-medium text-on-brand shadow-card transition-colors hover:bg-brand-hover"
            >
              Ask about the starter package
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

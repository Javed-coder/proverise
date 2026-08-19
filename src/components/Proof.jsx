import gbpPerformance from "../assets/gbp-performance.png";

// Figures read straight off the Business Profile dashboard, Mar–Aug 2026.
const metrics = [
  { label: "Profile views", value: "404" },
  { label: "Search appearances", value: "53" },
  { label: "Top search term", value: "“crystal clear”" },
  { label: "Found on mobile", value: "38%" },
];

export default function Proof() {
  return (
    <section id="proof" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="text-sm font-medium text-brand">Why trust me</span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              I've run a local
              <br />
              service business myself.
            </h2>
            <p className="mt-5 text-ink-soft leading-relaxed">
              Before building websites, I ran a window cleaning business —
              start to finish. I know what it's like to rely on Google to
              bring in customers, and how much a strong online presence
              actually matters when you're the one showing up to do the work.
            </p>
            <p className="mt-4 text-ink-soft leading-relaxed">
              That's the perspective I bring to every project: I'm not just
              building a website, I understand the business behind it.
            </p>
            <a
              href="https://share.google/BnPNkAP9tRkcLFIIP"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-brand"
            >
              View the Google Business Profile →
            </a>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-wash text-brand font-semibold">
                GB
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">Window Cleaning Business</p>
                <p className="text-xs text-ink-soft">Google Business Profile · Mar–Aug 2026</p>
              </div>
            </div>
            <dl className="mt-6 space-y-3 text-sm text-ink-soft">
              {metrics.map((metric, i) => (
                <div
                  key={metric.label}
                  className={`flex items-center justify-between ${
                    i < metrics.length - 1 ? "border-b border-line pb-3" : ""
                  }`}
                >
                  <dt>{metric.label}</dt>
                  <dd className="font-medium text-ink">{metric.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <figure className="mt-16">
          <div className="overflow-hidden rounded-2xl border border-line bg-navy p-2">
            <img
              src={gbpPerformance}
              width={1478}
              height={1110}
              loading="lazy"
              alt="Google Business Profile performance dashboard for the window cleaning business, March to August 2026: 404 people viewed the profile and 53 searches surfaced it, with 'crystal clear' the top search term."
              className="w-full rounded-xl [mask-image:linear-gradient(to_bottom,black_84%,transparent)]"
            />
          </div>
          <figcaption className="mt-4 flex items-center justify-center gap-2 text-xs text-ink-soft">
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5 shrink-0">
              <path
                d="M3.5 8.5 L6.5 11.5 L12.5 4.5"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-accent"
              />
            </svg>
            Unedited dashboard from my own Google Business Profile, Mar–Aug 2026.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

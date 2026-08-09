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
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-brand"
            >
              View the Google Business Profile →
            </a>
          </div>

          <div className="rounded-2xl border border-line bg-white p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-light text-brand font-semibold">
                GB
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">Window Cleaning Business</p>
                <p className="text-xs text-ink-soft">Google Business Profile · Founder-operated</p>
              </div>
            </div>
            <div className="mt-6 space-y-3 text-sm text-ink-soft">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span>Built & managed by</span>
                <span className="font-medium text-ink">Me, solo</span>
              </div>
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span>Found through</span>
                <span className="font-medium text-ink">Google Maps search</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Lesson learned</span>
                <span className="font-medium text-ink">Visibility = customers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

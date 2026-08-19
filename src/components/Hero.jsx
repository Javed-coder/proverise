export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-28 md:pb-32">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-ink-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Now booking new clients
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-ink md:text-6xl">
          Websites that make local businesses{" "}
          <span className="text-brand">look as good</span> as their work.
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">
          I build fast, modern websites and local SEO for home-service and small
          businesses — so when someone searches for you, they find you first
          and trust you immediately.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#contact"
            className="w-full rounded-full bg-brand px-7 py-3.5 text-center text-sm font-medium text-on-brand transition-colors hover:bg-brand-hover sm:w-auto"
          >
            Start your project
          </a>
          <a
            href="#proof"
            className="w-full rounded-full border border-line px-7 py-3.5 text-center text-sm font-medium text-ink transition-colors hover:border-ink sm:w-auto"
          >
            See my work
          </a>
        </div>
      </div>
    </section>
  );
}

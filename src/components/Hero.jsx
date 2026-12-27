/**
 * Deliberately not wrapped in <Reveal>. The h1 here is the LCP element, and an
 * element sitting at opacity 0 does not count as painted — a fade-in would push
 * Largest Contentful Paint out by the length of the animation. On a site whose
 * pitch is ranking on Google, that trade is not worth making.
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden px-6 pt-20 pb-24 md:pt-28 md:pb-32"
    >
      {/*
        Brand glow. Decorative only — absolutely positioned so it adds no layout
        and cannot affect LCP. Dark grounds swallow a soft glow, so the opacity
        is raised there.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-[-20rem] left-1/2 h-[34rem] w-[52rem] max-w-[150vw] -translate-x-1/2 rounded-full bg-brand opacity-[0.10] blur-[120px] dark:opacity-[0.22]" />
        <div className="absolute top-[-9rem] left-[64%] h-[20rem] w-[26rem] max-w-[95vw] -translate-x-1/2 rounded-full bg-accent opacity-[0.09] blur-[110px] dark:opacity-[0.15]" />
      </div>

      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-ink-soft shadow-card">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Now booking new clients
        </div>

        <h1 className="text-4xl leading-[1.06] font-semibold tracking-tight text-balance text-ink sm:text-5xl md:text-6xl lg:text-7xl">
          Websites that make Ottawa businesses{" "}
          <span className="text-brand">look as good</span> as their work.
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-lg text-pretty text-ink-soft">
          I build fast websites and set up Google Business Profiles for Ottawa
          contractors, plumbers, renovators and other trades, so when someone
          searches for your service, they find you first and trust you right
          away.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#contact"
            className="w-full rounded-full bg-brand px-7 py-3.5 text-center text-sm font-medium text-on-brand shadow-card transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-lift sm:w-auto"
          >
            Start your project
          </a>
          <a
            href="tel:+16136004850"
            className="w-full rounded-full border border-line bg-surface px-7 py-3.5 text-center text-sm font-medium text-ink transition-colors hover:border-ink sm:w-auto"
          >
            Call 613-600-4850
          </a>
        </div>
      </div>
    </section>
  );
}

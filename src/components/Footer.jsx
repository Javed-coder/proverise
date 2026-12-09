import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-band py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Logo onDark className="text-base" />
            <p className="mt-3 max-w-xs text-sm text-white/60">
              Web design and local SEO for Ottawa home-service and small
              businesses.
            </p>
          </div>

          {/*
            NAP block. Keep the name, locality and phone here byte-identical to
            the Google Business Profile — inconsistent NAP across a site and its
            listing is a well-known drag on local ranking.
          */}
          <address className="text-sm text-white/60 not-italic sm:text-right">
            <span className="block font-medium text-white">Proverise</span>
            Ottawa, Ontario, Canada
            <br />
            <a
              href="tel:+16136004850"
              className="transition-colors hover:text-accent-bright"
            >
              613-600-4850
            </a>
            <br />
            <a
              href="mailto:javed@proverise.ca"
              className="transition-colors hover:text-accent-bright"
            >
              javed@proverise.ca
            </a>
          </address>
        </div>

        <p className="mt-8 border-t border-white/10 pt-6 text-sm text-white/60">
          © {year} Proverise. Serving Ottawa and the National Capital Region.
        </p>
      </div>
    </footer>
  );
}

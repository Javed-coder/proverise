import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const links = [
    { label: "Services", href: "#services" },
    { label: "Starter package", href: "#starter" },
    { label: "Proof", href: "#proof" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" aria-label="Proverise — home">
          <Logo animate className="text-lg" />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-ink-soft transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="tel:+16136004850"
            className="hidden items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-brand lg:inline-flex"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A17 17 0 0 1 5 5.1 1.5 1.5 0 0 1 6.5 3.5Z" />
            </svg>
            613-600-4850
          </a>
          <ThemeToggle />
          <a
            href="#contact"
            className="rounded-full bg-solid px-5 py-2.5 text-sm font-medium text-on-solid transition-colors hover:bg-brand hover:text-on-brand"
          >
            Get in touch
          </a>
        </div>
      </nav>
    </header>
  );
}

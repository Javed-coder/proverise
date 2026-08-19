import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const links = [
    { label: "Services", href: "#services" },
    { label: "Proof", href: "#proof" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" aria-label="Proverise — home">
          <Logo className="text-lg" />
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

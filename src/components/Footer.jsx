import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-band py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <Logo onDark className="text-base" />
        <p className="text-sm text-white/60">
          © {year} Proverise. Built for local businesses that do great work.
        </p>
      </div>
    </footer>
  );
}

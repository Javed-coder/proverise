export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <span className="text-sm font-medium text-ink">
          Prove<span className="text-brand">rise</span>
        </span>
        <p className="text-sm text-ink-soft">
          © {year} Proverise. Built for local businesses that do great work.
        </p>
      </div>
    </footer>
  );
}

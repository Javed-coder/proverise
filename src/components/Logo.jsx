/**
 * The Proverise lockup: seal mark + wordmark.
 *
 * The mark is inlined as paths rather than loaded from Branding/*.svg so it can
 * take theme colors and stay crisp at any size. The wordmark stays live text —
 * the kit's SVGs set font-family="Poppins", which an <img> would never resolve.
 *
 * Scales off the root font-size, so `className="text-lg"` sizes mark and
 * wordmark together.
 */
export default function Logo({ variant = "light", className = "" }) {
  const dark = variant === "dark";
  const seal = dark ? "stroke-white" : "stroke-ink";

  return (
    <span className={`inline-flex items-center gap-[0.4em] ${className}`}>
      <svg
        viewBox="0 0 512 512"
        aria-hidden="true"
        className="h-[1.5em] w-[1.5em] shrink-0"
      >
        <path
          d="M 447.3 197.5 A 200 200 0 1 1 346.8 77.8"
          fill="none"
          strokeWidth="30"
          strokeLinecap="round"
          className={seal}
        />
        <path
          d="M150 272 L232 352 L330 228"
          fill="none"
          strokeWidth="42"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={seal}
        />
        <path
          d="M330 228 L406 132"
          fill="none"
          strokeWidth="42"
          strokeLinecap="round"
          className={dark ? "stroke-accent-bright" : "stroke-brand"}
        />
        <circle
          cx="436"
          cy="94"
          r="16"
          className={dark ? "fill-accent-bright" : "fill-accent"}
        />
      </svg>

      <span
        className={`font-display font-medium tracking-[-0.02em] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        Prove
        <span className={dark ? "text-accent-bright" : "text-brand"}>rise</span>
      </span>
    </span>
  );
}

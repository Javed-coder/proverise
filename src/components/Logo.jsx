/**
 * The Proverise lockup: seal mark + wordmark.
 *
 * The mark is inlined as paths rather than loaded from Branding/*.svg so it can
 * take theme colors and stay crisp at any size. The wordmark stays live text —
 * the kit's SVGs set font-family="Poppins", which an <img> would never resolve.
 *
 * Colors come from --logo-* in index.css, so the lockup follows the theme.
 * Pass onDark on a surface that stays navy in both themes (the footer band).
 *
 * `animate` draws the mark on: seal, then check, then the rise stroke, then the
 * dot — prove, then rise. Each path carries pathLength="1" so the dash offset is
 * a plain 1-to-0 slide and does not depend on the real geometry length.
 *
 * Scales off the root font-size, so `className="text-lg"` sizes mark and
 * wordmark together.
 */
export default function Logo({
  onDark = false,
  animate = false,
  className = "",
}) {
  return (
    <span
      className={`inline-flex items-center gap-[0.4em] ${
        onDark ? "logo-on-dark" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 512 512"
        aria-hidden="true"
        className={`h-[1.5em] w-[1.5em] shrink-0 ${animate ? "logo-draw" : ""}`}
      >
        <path
          d="M 447.3 197.5 A 200 200 0 1 1 346.8 77.8"
          fill="none"
          strokeWidth="30"
          strokeLinecap="round"
          pathLength="1"
          className="logo-arc stroke-[var(--logo-seal)]"
        />
        <path
          d="M150 272 L232 352 L330 228"
          fill="none"
          strokeWidth="42"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
          className="logo-check stroke-[var(--logo-seal)]"
        />
        <path
          d="M330 228 L406 132"
          fill="none"
          strokeWidth="42"
          strokeLinecap="round"
          pathLength="1"
          className="logo-rise stroke-[var(--logo-rise)]"
        />
        <circle
          cx="436"
          cy="94"
          r="16"
          className="logo-dot fill-[var(--logo-dot)]"
        />
      </svg>

      <span className="font-display font-medium tracking-[-0.02em] text-[var(--logo-seal)]">
        Prove<span className="text-[var(--logo-rise)]">rise</span>
      </span>
    </span>
  );
}

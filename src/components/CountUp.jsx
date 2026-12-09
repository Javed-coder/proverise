import { useEffect, useState } from "react";
import useInView from "../hooks/useInView";

const easeOut = (t) => 1 - Math.pow(1 - t, 3);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Counts from zero to `to` when scrolled into view — used on the Business
 * Profile figures, which are the numbers a visitor should actually look at.
 *
 * Initial state is the real figure, not zero, so the prerendered HTML and any
 * visitor without JavaScript see "404" rather than "0" — a crawler reading a
 * zero here would be reading the opposite of the claim. The mount effect drops
 * it to zero on the client, which happens long before the card is scrolled to.
 *
 * Renders with tabular-nums so the digits do not jitter the row width while
 * they tick.
 */
export default function CountUp({ to, suffix = "", duration = 1100 }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    setValue(0);
  }, []);

  useEffect(() => {
    if (!inView) return;

    if (prefersReducedMotion()) {
      setValue(to);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(easeOut(progress) * to));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

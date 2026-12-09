import { useEffect, useRef, useState } from "react";

/**
 * Reports the first time an element scrolls into view, then stops observing.
 *
 * One-shot on purpose: re-running the animation every time something scrolls
 * back past is the tell of a template site. Anything already on screen at mount
 * (the hero) reports true immediately, so above-the-fold content animates in on
 * load rather than waiting for a scroll that may never come.
 */
export default function useInView({
  rootMargin = "0px 0px -10% 0px",
  threshold = 0.15,
} = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { rootMargin, threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  return [ref, inView];
}

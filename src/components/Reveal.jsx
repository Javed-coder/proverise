import useInView from "../hooks/useInView";

/**
 * Lifts and fades its children into place the first time they reach the
 * viewport.
 *
 * The hidden state is scoped to html.js, which index.html sets before first
 * paint. With JavaScript disabled the class never lands, so the content is
 * plainly visible instead of stranded at opacity 0 — a reveal pattern that can
 * hide the whole page on failure is not worth the polish.
 *
 * prefers-reduced-motion is handled in index.css.
 */
export default function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}) {
  const [ref, inView] = useInView();

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={`${inView ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

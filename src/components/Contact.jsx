import { useState } from "react";
import Reveal from "./Reveal";

const fieldClass =
  "w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand";

/**
 * Submitted with fetch so the visitor stays on the page and sees a thank-you
 * message instead of Netlify's generic success page.
 *
 * Netlify only registers a form it finds in static HTML at deploy time, so the
 * field list here must match public/__forms.html exactly. The POST goes to that
 * file, which is where Netlify expects it.
 */
export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(`Form returned ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-2xl px-6">
        <Reveal>
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Let's build something that
              <br className="hidden md:block" /> gets you found.
            </h2>
            <p className="mt-4 text-ink-soft">
              Tell me a bit about your business. I'll get back to you within a day.
            </p>
            <p className="mt-3 text-sm text-ink-soft">
              Prefer to talk?{" "}
              <a
                href="tel:+16136004850"
                className="font-medium text-brand transition-colors hover:text-brand-hover"
              >
                Call 613-600-4850
              </a>
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          {status === "sent" ? (
            <div
              role="status"
              className="mt-10 rounded-2xl border border-line bg-surface p-8 text-center shadow-card"
            >
              <p className="text-lg font-semibold text-ink">Thanks, your message is in.</p>
              <p className="mt-2 text-sm text-ink-soft">
                I'll call or email you within a day. If it's urgent, call{" "}
                <a href="tel:+16136004850" className="font-medium text-brand">
                  613-600-4850
                </a>
                .
              </p>
            </div>
          ) : (
            <form
              name="contact"
              method="POST"
              onSubmit={handleSubmit}
              className="mt-10 space-y-5 rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8"
            >
              <input type="hidden" name="form-name" value="contact" />
              <input type="hidden" name="subject" value="New lead from proverise.ca" />
              {/* Honeypot: hidden from people, filled in by spam bots. */}
              <p hidden>
                <label>
                  Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="business" className="mb-1.5 block text-sm font-medium text-ink">
                    Business name
                  </label>
                  <input
                    id="business"
                    name="business"
                    type="text"
                    autoComplete="organization"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
                    Email <span className="font-normal text-ink-soft">(optional)</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
                  What do you need help with?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className={`resize-none ${fieldClass}`}
                />
              </div>

              {status === "error" && (
                <p role="alert" className="text-sm text-ink">
                  Sorry, that didn't send. Please try again, or call{" "}
                  <a href="tel:+16136004850" className="font-medium text-brand">
                    613-600-4850
                  </a>
                  .
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-full bg-brand px-7 py-3.5 text-sm font-medium text-on-brand transition-colors hover:bg-brand-hover disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

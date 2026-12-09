import Reveal from "./Reveal";

const fieldClass =
  "w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand";

export default function Contact() {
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
              Tell me a bit about your business. I'll reply within a day.
            </p>
            <p className="mt-3 text-sm text-ink-soft">
              Prefer to talk?{' '}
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
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            className="mt-10 space-y-5 rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8"
          >
            <input type="hidden" name="form-name" value="contact" />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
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
                  className={fieldClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className={fieldClass}
              />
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

            <button
              type="submit"
              className="w-full rounded-full bg-brand px-7 py-3.5 text-sm font-medium text-on-brand transition-colors hover:bg-brand-hover"
            >
              Send message
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

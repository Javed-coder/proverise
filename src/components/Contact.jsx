export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-2xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Let's build something that
            <br className="hidden md:block" /> gets you found.
          </h2>
          <p className="mt-4 text-ink-soft">
            Tell me a bit about your business. I'll reply within a day.
          </p>
        </div>

        <form
          name="contact"
          method="POST"
          data-netlify="true"
          className="mt-10 space-y-5"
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
                className="w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand"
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
                className="w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand"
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
              className="w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand"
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
              className="w-full resize-none rounded-lg border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-brand px-7 py-3.5 text-sm font-medium text-on-brand transition-colors hover:bg-brand-hover"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}

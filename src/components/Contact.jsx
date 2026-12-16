function Contact() {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto flex w-full max-w-360 flex-col gap-6">
        <h2 className="text-3xl font-semibold text-primary md:text-4xl">
          Get in touch
        </h2>
        <p className="text-base text-secondary md:text-xl">
          Interested in working together or have an opportunity in mind? Feel
          free to reach out.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#email"
            className="rounded-xl bg-primary px-4 py-3 text-background"
          >
            Email me →
          </a>
          <a
            href="#LinkedIn"
            className="rounded-xl border border-border bg-background px-4 py-3"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}
export default Contact;

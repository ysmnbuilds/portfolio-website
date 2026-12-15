function Hero() {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto flex w-full max-w-360 flex-col gap-6">
        <h1 className="text-4xl font-semibold text-primary md:text-5xl">
          Frontend Developer
        </h1>
        <p className="text-base text-secondary md:text-xl">
          I build responsive, user-centered web applications with a focus on
          usability and intuitive interfaces.
        </p>
        <div className="flex flex-wrap gap-3">
          <span className="rounded-xl bg-surface px-3 py-2">React</span>
          <span className="rounded-xl bg-surface px-3 py-2">JavaScript</span>
          <span className="rounded-xl bg-surface px-3 py-2">Tailwind CSS</span>
          <span className="rounded-xl bg-surface px-3 py-2">Figma</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-xl bg-primary px-4 py-3 text-background"
          >
            View projects
          </a>
          <a
            href="/cv.pdf"
            className="rounded-xl border border-border bg-background px-4 py-3"
          >
            View CV
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;

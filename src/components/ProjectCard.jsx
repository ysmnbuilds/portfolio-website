function ProjectCard({ title, description, technologies }) {
  return (
    <article className="min-w-0 overflow-hidden rounded-xl border border-border">
      <div className="aspect-video w-full bg-surface"></div>
      <div className="flex flex-col gap-4 p-6">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="text-base text-secondary md:text-xl">{description}</p>
        <div className="flex flex-wrap gap-3">
          {technologies.map((technology) => (
            <span key={technology} className="rounded-xl bg-surface px-3 py-2">
              {technology}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;

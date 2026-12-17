import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";

function Projects() {
  return (
    <section className="mt-16 px-6 md:mt-24">
      <div className="mx-auto flex w-full max-w-360 min-w-0 flex-col gap-6">
        <h2 className="text-3xl font-semibold text-primary md:text-4xl">
          Selected Projects
        </h2>
        <p className="text-base text-secondary md:text-xl">
          A selection of projects showcasing my technical and design skills.
        </p>

        <div className="grid w-full min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              slug={project.slug}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

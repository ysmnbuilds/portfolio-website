import { useParams, Link } from "react-router";
import { projects } from "../data/projects";

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((project) => project.slug === slug);
  if (!project) {
    return <main>Project not found.</main>;
  }
  return (
    <main className="px-6 py-16 md:py-24">
      <div className="mx-auto w-full max-w-360">
        <div className="flex flex-col gap-6">
          <Link to="/#projects" className="text-base text-secondary">
            ← Back to projects
          </Link>
          <h1 className="text-5xl font-semibold">{project.title}</h1>
          <p className="text-base text-secondary md:text-xl">
            {project.description}
          </p>

          {/* Project Meta */}
          <dl className="flex flex-row gap-10 rounded-xl border border-border px-3 py-3">
            <div className="flex flex-col gap-2">
              <dt className="text-sm font-medium text-secondary">ROLE</dt>
              <dd className="">{project.role}</dd>
            </div>

            <div className="flex flex-col gap-2">
              <dt className="text-sm font-medium text-secondary">
                TECHNOLOGIES
              </dt>
              <dd>{project.technologies.join(", ")}</dd>
            </div>

            <div className="flex flex-col gap-2">
              <dt className="text-sm font-medium text-secondary">
                PROJECT TYPE
              </dt>
              <dd>{project.type}</dd>
            </div>
          </dl>
        </div>
      </div>
    </main>
  );
}

export default ProjectDetail;

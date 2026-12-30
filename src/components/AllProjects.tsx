import { featuredProjects, otherProjects } from "@/constants";
import { ProjectCard } from "@/components/ProjectCard";

const AllProjects = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Projects
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Full-stack and frontend web apps with public source code. Each one says
        whether I built it with an AI agent or without AI.
      </p>

      <h2 className="sr-only">All projects</h2>
      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
        {featuredProjects.map((project) => (
          <li key={project.slug} className="lg:col-span-3">
            <ProjectCard project={project} priority />
          </li>
        ))}
        {otherProjects.map((project) => (
          <li key={project.slug} className="lg:col-span-2">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AllProjects;

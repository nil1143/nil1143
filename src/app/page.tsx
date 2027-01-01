import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/ProjectCard";
import { AiBadge } from "@/components/AiBadge";
import { featuredProjects, otherProjects } from "@/constants";
import { site } from "@/constants/site";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="py-14 sm:py-20">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          Tomasz Nilipiuk
          <span className="mt-2 block text-primary">Full-stack developer</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          I build full-stack web apps with Next.js, TypeScript and PostgreSQL.
          I wrote five projects without AI and built two with an AI coding
          agent, whose work I plan and check.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href="/projects">
              Projects
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="ghost">
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              <Github />
              GitHub
            </a>
          </Button>
          <Button asChild size="lg" variant="ghost">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin />
              LinkedIn
            </a>
          </Button>
        </div>
      </section>

      <section aria-labelledby="featured" className="pb-16">
        <h2 id="featured" className="text-2xl font-semibold sm:text-3xl">
          Featured projects
        </h2>
        <div className="mt-8 space-y-14">
          {featuredProjects.map((project, index) => (
            <article
              key={project.slug}
              className="grid items-center gap-6 lg:grid-cols-5 lg:gap-10"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg border bg-muted lg:col-span-3">
                <Image
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 1024px) 100vw, 660px"
                  className="object-cover object-top"
                />
              </div>
              <div className="lg:col-span-2">
                <AiBadge aiAssisted={project.aiAssisted} />
                <h3 className="mt-3 text-xl font-semibold">{project.name}</h3>
                <p className="mt-3 text-muted-foreground">
                  {project.description}
                </p>
                <p className="mt-3 text-sm">
                  {project.technologies.map((tech) => tech.name).join("\u00a0· ")}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button asChild>
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`${project.name}: view details`}
                    >
                      View details
                    </Link>
                  </Button>
                  {project.live_link && (
                    <Button asChild variant="outline">
                      <a
                        href={project.live_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name}: live demo`}
                      >
                        Live demo
                      </a>
                    </Button>
                  )}
                  <Button asChild variant="outline">
                    <a
                      href={project.source_code_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name}: source code`}
                    >
                      Source code
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="more" className="pb-16">
        <h2 id="more" className="text-2xl font-semibold sm:text-3xl">
          More projects
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section aria-labelledby="ai" className="border-t py-16">
        <h2 id="ai" className="text-2xl font-semibold sm:text-3xl">
          How I work with AI
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          The agent writes code. I make the decisions, set the limits and check
          the result. See my workflow and a payment bug that the tests missed.
        </p>
        <Button asChild variant="outline" className="mt-5">
          <Link href="/how-i-work-with-ai">See how I work</Link>
        </Button>
      </section>

      <section
        aria-labelledby="about"
        className="grid gap-10 border-t py-16 md:grid-cols-2"
      >
        <div>
          <h2 id="about" className="text-2xl font-semibold sm:text-3xl">
            About
          </h2>
          <p className="mt-4 text-muted-foreground">{site.about}</p>
          <Button asChild variant="outline" className="mt-5">
            <Link href="/about">More about me</Link>
          </Button>
        </div>
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">Contact</h2>
          <p className="mt-4 text-muted-foreground">
            Have a role or a project in mind? Send me a message.
          </p>
          <Button asChild className="mt-5">
            <Link href="/contact">Get in touch</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

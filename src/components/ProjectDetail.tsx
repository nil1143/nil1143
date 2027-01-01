import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import type { Feature, Project } from "@/types/project";
import { AiBadge } from "@/components/AiBadge";
import { ImageCarousel } from "@/components/ImageCarousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const FeatureList = ({ items }: { items: Feature[] }) => (
  <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
    {items.map(({ title, description }) => (
      <li key={title}>
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-1 text-muted-foreground">{description}</p>
      </li>
    ))}
  </ul>
);

export const ProjectDetail = ({ project }: { project: Project }) => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link href="/projects">
          <ArrowLeft />
          All projects
        </Link>
      </Button>

      <header className="mt-6">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="capitalize">
            {project.category}
          </Badge>
          <AiBadge aiAssisted={project.aiAssisted} />
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {project.name}
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          {project.description}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.live_link && (
            <Button asChild>
              <a
                href={project.live_link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink />
                Live demo
              </a>
            </Button>
          )}
          <Button asChild variant={project.live_link ? "outline" : "default"}>
            <a
              href={project.source_code_link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github />
              Source code
            </a>
          </Button>
        </div>
        {project.demo_note && (
          <p className="mt-3 text-sm text-muted-foreground">
            {project.demo_note}
          </p>
        )}
      </header>

      <div className="mt-10">
        <ImageCarousel
          images={project.images ?? [project.image]}
          projectName={project.name}
        />
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-3">
        <div className="space-y-12 lg:col-span-2">
          <section aria-labelledby="features">
            <h2 id="features" className="text-2xl font-semibold">
              Features
            </h2>
            <FeatureList items={project.features} />
          </section>

          {project.highlights && (
            <section aria-labelledby="highlights">
              <h2 id="highlights" className="text-2xl font-semibold">
                Technical highlights
              </h2>
              <FeatureList items={project.highlights} />
            </section>
          )}
        </div>

        <section aria-labelledby="stack">
          <h2 id="stack" className="text-2xl font-semibold">
            Stack
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map(({ name, color, icon: Icon }) => (
              <li
                key={name}
                className="flex items-center gap-2 rounded-lg border bg-muted px-3 py-2 text-sm"
              >
                <Icon className="size-4" style={{ color }} aria-hidden />
                {name}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {project.decisions && (
        <section aria-labelledby="decisions" className="mt-14">
          <h2 id="decisions" className="text-2xl font-semibold">
            Key decisions
          </h2>
          <div className="mt-2 divide-y">
            {project.decisions.map(({ title, problem, decision, result }) => (
              <article
                key={title}
                className="grid gap-4 py-8 lg:grid-cols-3 lg:gap-12"
              >
                <h3 className="text-lg font-semibold">{title}</h3>
                <dl className="space-y-4 lg:col-span-2">
                  {[
                    ["Problem", problem],
                    ["Decision", decision],
                    ["Result", result],
                  ].map(([label, text]) => (
                    <div
                      key={label}
                      className="grid gap-1 sm:grid-cols-[6rem_1fr]"
                    >
                      <dt className="text-sm/6 font-medium text-primary">
                        {label}
                      </dt>
                      <dd className="max-w-prose">{text}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

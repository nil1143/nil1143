import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types/project";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AiBadge } from "@/components/AiBadge";
import { ExternalLink, ArrowRight, Github } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export const ProjectCard = ({ project, priority = false }: ProjectCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group flex flex-col h-full border-border/50">
      {/* Mouse-only shortcut: the "View details" button below is the accessible link */}
      <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden>
        <div className="relative rounded-lg mx-4 aspect-[16/10] overflow-hidden border bg-muted">
          <Image
            src={project.image}
            alt=""
            fill
            quality={95} // Higher quality for screenshots
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>
      
      <CardHeader className="flex-grow content-start">
        <AiBadge aiAssisted={project.aiAssisted} />
        <CardTitle className="mt-2">
          <h3>{project.name}</h3>
        </CardTitle>
        <CardDescription className="line-clamp-none">
          {project.description}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, idx) => {
            const TechIcon = tech.icon;
            return (
              <div
                key={idx}
                className="p-2 rounded-full bg-muted border border-border/50"
                title={tech.name}
              >
                <TechIcon className="w-5 h-5" style={{ color: tech.color }} aria-hidden />
                <span className="sr-only">{tech.name}</span>
              </div>
            );
          })}
        </div>
      </CardContent>
      
      <CardFooter className="flex flex-wrap gap-2 mt-auto">
        {/* Primary CTA - View Details (internal link) */}
        <Button asChild size="sm" className="flex-1 group/btn">
          <Link
            href={`/projects/${project.slug}`}
            className="flex items-center gap-2"
            aria-label={`${project.name}: view details`}
          >
            View details
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
        
        {/* Secondary CTA - demo, or the source code when there is no demo */}
        <Button asChild variant="outline" size="sm" className="flex-1">
          <Link
            href={project.live_link ?? project.source_code_link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name}: ${project.live_link ? "live demo" : "source code"}`}
          >
            {project.live_link ? <ExternalLink /> : <Github />}
            {project.live_link ? "Live demo" : "Source code"}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
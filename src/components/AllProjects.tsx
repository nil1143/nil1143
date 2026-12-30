import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getProjectsByCategory } from "@/constants";
import { ProjectCard } from "@/components/ProjectCard";

const tabs = [
  { label: "Full Stack", category: "full-stack" },
  { label: "Frontend", category: "frontend" },
] as const;

const AllProjects = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Projects
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Web apps I built and deployed. Each one has a live demo and public
        source code.
      </p>

      <Tabs defaultValue="full-stack" className="mt-8">
        <TabsList className="grid w-full grid-cols-2 sm:w-80">
          {tabs.map(({ label, category }) => (
            <TabsTrigger key={category} value={category}>
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map(({ category }) => (
          <TabsContent key={category} value={category} className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {getProjectsByCategory(category).map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  priority={index < 3}
                />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
};

export default AllProjects;

import data from "@/data/projects.json";
import { projectSchema } from "@/lib/schemas";
import { ProjectCard } from "./ProjectCard";
import ProjectsWithFilter from "./ProjectsWithFilter";

interface Props {
  limit?: number;
}

export default function Projects({ limit }: Props) {
  const projects = projectSchema.parse(data).projects;

  // Full list (projects page) gets the tag filter; the home page shows a few cards.
  if (!limit) return <ProjectsWithFilter projects={projects} />;

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {projects.slice(0, limit).map((project) => (
        <ProjectCard key={project.name} project={project} />
      ))}
    </section>
  );
}

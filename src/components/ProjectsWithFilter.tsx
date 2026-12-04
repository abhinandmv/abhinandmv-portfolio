"use client";

import { Project } from "@/lib/schemas";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { ProjectCard } from "./ProjectCard";

const ALL = "All";
const FILTER_COUNT = 6; // most-used tags shown as filters

interface Props {
  projects: Project[];
}

export default function ProjectsWithFilter({ projects }: Props) {
  const [tag, setTag] = useState(ALL);

  const counts = new Map<string, number>();
  projects.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
  const tags = [
    ALL,
    ...[...counts].sort((a, b) => b[1] - a[1]).slice(0, FILTER_COUNT).map(([t]) => t),
  ];
  const shown = tag === ALL ? projects : projects.filter((p) => p.tags.includes(tag));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by technology">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={t === tag}
            onClick={() => setTag(t)}
            className={cn(
              "h-10 rounded-xl border px-3.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary",
              t === tag && "border-primary bg-soft text-primary",
            )}
          >
            {t}
          </button>
        ))}
      </div>
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </section>
    </div>
  );
}

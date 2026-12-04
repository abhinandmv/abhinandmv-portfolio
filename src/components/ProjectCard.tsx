import { Project } from "@/lib/schemas";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import Icon from "./Icon";

interface Props {
  project: Project;
}

export function ProjectCard({ project }: Props) {
  const { name, href, description, image, tags, links } = project;

  return (
    <article className="card-lift group flex flex-col overflow-hidden rounded-3xl border bg-card">
      {image && (
        <Link href={href || image} className="aspect-[16/10] overflow-hidden bg-muted">
          <Image
            src={image}
            alt={name}
            width={800}
            height={500}
            className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </Link>
      )}
      <div className="flex flex-1 flex-col gap-2.5 p-5 sm:p-6">
        <h3 className="font-display text-xl font-bold leading-tight tracking-tight">
          {name}
        </h3>
        <Markdown className="prose line-clamp-3 max-w-full text-pretty text-sm text-muted-foreground dark:prose-invert">
          {description}
        </Markdown>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.toSorted().map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        {links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2 pt-1.5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                <Icon name={link.icon} aria-hidden="true" className="size-3.5" />
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

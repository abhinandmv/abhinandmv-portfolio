import { Publication } from "@/lib/schemas";
import Link from "next/link";
import Markdown from "react-markdown";
import Icon from "./Icon";

interface Props {
  publication: Publication;
}

// Bold phrases in the description ("**0.176 BPP**") become result tiles: last word is the label.
function metricsOf(description: string) {
  return [...description.matchAll(/\*\*(.+?)\*\*/g)].map(([, text]) => {
    const words = text.trim().split(" ");
    return { label: words.pop()!, value: words.join(" ") || text };
  });
}

export function PublicationCard({ publication }: Props) {
  const { title, venue, date, role, description, tags, links } = publication;
  const metrics = metricsOf(description);

  return (
    <article className="flex flex-wrap gap-9 rounded-[28px] bg-soft p-6 sm:p-10">
      <div className="min-w-0 flex-[999_1_440px]">
        <p className="text-sm font-semibold text-primary">
          {role} · {date}
        </p>
        <h3 className="mt-2.5 text-balance font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
          {title}
        </h3>
        <p className="mt-2 text-[15px] text-muted-foreground">{venue}</p>
        <Markdown className="prose mt-3 max-w-[68ch] text-pretty text-[15px] text-foreground dark:prose-invert">
          {description}
        </Markdown>
        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.toSorted().map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-background px-2.5 py-0.5 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        {links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target="_blank"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-[18px] text-[15px] font-semibold text-primary-foreground transition hover:brightness-110"
              >
                <Icon name={link.icon} aria-hidden="true" className="size-4" />
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>
      {metrics.length > 0 && (
        <div className="grid flex-[1_1_100%] content-center gap-3 md:grid-cols-3 lg:flex-[1_1_220px] lg:grid-cols-1">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-2xl bg-background px-5 py-3.5">
              <div className="whitespace-nowrap font-display text-2xl font-bold leading-tight text-primary lg:text-3xl">
                {m.value}
              </div>
              <div className="text-[13px] text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

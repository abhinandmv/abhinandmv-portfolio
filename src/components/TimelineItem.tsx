import { Experience } from "@/lib/schemas";
import Link from "next/link";
import Icon from "./Icon";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/Avatar";

interface Props {
  experience: Experience;
}

export default function TimelineItem({ experience }: Props) {
  return (
    <li className="border-t py-5">
      <ExperienceBody experience={experience} />
    </li>
  );
}

// Logo, dates, title, bullets and links of one entry; shared by the home list and the education path.
export function ExperienceBody({ experience }: Props) {
  const { name, href, title, logo, start, end, description, links } =
    experience;

  return (
    <div className="grid grid-cols-[48px_minmax(0,1fr)] gap-4">
      <Link href={href} target="_blank" className="h-fit">
        <Avatar className="size-12 rounded-xl border bg-white">
          <AvatarImage src={logo} alt={name} className="object-contain" />
          <AvatarFallback className="rounded-xl">{name[0]}</AvatarFallback>
        </Avatar>
      </Link>
      <div className="flex flex-col">
        {start && (
          <time className="text-[13px] text-muted-foreground">
            {start} – {end ? end : "Present"}
          </time>
        )}
        <h4 className="text-[17px] font-semibold leading-snug">{name}</h4>
        {title && <p className="text-[15px] text-muted-foreground">{title}</p>}
        {description && (
          <ul className="mt-2.5 list-outside list-disc space-y-1 pl-[18px] text-[15px]">
            {description.map((desc, i) => (
              <li key={i}>{desc}</li>
            ))}
          </ul>
        )}
        {links && links.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon name={link.icon} aria-hidden="true" className="size-3.5" />
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

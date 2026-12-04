import { Certification } from "@/lib/schemas";
import Link from "next/link";
import Icon from "./Icon";

interface Props {
  certification: Certification;
}

export function CertificationCard({ certification }: Props) {
  const { name, issuer, date, description, icon, links } = certification;

  return (
    <li className="grid grid-cols-[44px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 border-t py-[18px] sm:grid-cols-[44px_minmax(0,1fr)_auto]">
      <div className="grid size-11 place-items-center rounded-xl bg-soft text-primary">
        {icon && <Icon name={icon} aria-hidden="true" className="size-5" />}
      </div>
      <div>
        <h3 className="font-semibold leading-snug">{name}</h3>
        <p className="text-sm text-muted-foreground">
          {issuer} · <time>{date}</time>
        </p>
        {description && (
          <p className="text-pretty text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {links && links.length > 0 && (
        <div className="col-start-2 flex flex-wrap gap-2 sm:col-start-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target="_blank"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              <Icon name={link.icon} aria-hidden="true" className="size-3.5" />
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </li>
  );
}

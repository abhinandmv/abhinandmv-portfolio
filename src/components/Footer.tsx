import data from "@/data/socials.json";
import { socialSchema } from "@/lib/schemas";
import Link from "next/link";

export default function Footer() {
  const socials = socialSchema.parse(data).socials;
  const email = socials.find((s) => s.href.startsWith("mailto:"));

  return (
    <footer className="mt-24 border-t">
      <div className="container-page flex flex-wrap items-end justify-between gap-7 pb-8 pt-14">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
            let&apos;s talk.
          </h2>
          {email && (
            <a
              href={email.href}
              className="mt-3 inline-block break-all border-b-2 border-primary text-lg transition-colors hover:text-primary"
            >
              {email.href.replace("mailto:", "")}
            </a>
          )}
        </div>
        <div className="flex gap-5 font-medium">
          {socials
            .filter((s) => s !== email)
            .map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-primary"
              >
                {s.name}
              </a>
            ))}
          <Link href="/contact" className="transition-colors hover:text-primary">
            Contact
          </Link>
        </div>
      </div>
      <div className="container-page flex flex-wrap justify-between gap-2 border-t pb-7 pt-5 text-sm text-muted-foreground">
        <span>
          &copy; {new Date().getFullYear()}{" "}
          <Link href="/" className="link">
            abhinandmv.me
          </Link>
        </span>
        <Link className="link font-bold" href="/privacy">
          privacy.
        </Link>
      </div>
    </footer>
  );
}

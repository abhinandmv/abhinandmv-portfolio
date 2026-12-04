import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import data from "@/data/socials.json";
import { socialSchema } from "@/lib/schemas";
import { ArrowRight } from "lucide-react";

export default function ContactPage() {
  const socials = socialSchema.parse(data).socials;

  return (
    <article className="mt-12 grid grid-cols-1 overflow-hidden rounded-[28px] border pb-0 md:grid-cols-[5fr_7fr]">
      <aside className="relative flex flex-col gap-5 overflow-hidden bg-primary p-7 text-primary-foreground sm:p-12">
        {/* decorative ring */}
        <div
          aria-hidden="true"
          className="absolute -right-28 -top-28 size-[300px] rounded-full border-[48px] border-primary-foreground/10"
        />
        <h1 className="title relative sm:text-6xl">contact me.</h1>
        <p className="relative max-w-[34ch] text-[17px]">
          Have a project or a question? Send a message, or reach me directly.
        </p>
        <ul className="relative mt-auto grid gap-2.5 pt-3">
          {socials.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-3.5 rounded-2xl bg-primary-foreground/10 px-3.5 py-3 transition-[background-color,transform] hover:translate-x-[3px] hover:bg-primary-foreground/20 motion-reduce:transition-none"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-primary-foreground text-primary">
                  <Icon name={s.icon} aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <small className="block text-[13px] opacity-85">{s.name}</small>
                  <b className="break-all font-semibold">
                    {s.href
                      .replace("mailto:", "")
                      .replace(/^https?:\/\/(www\.)?[^/]+\/(in\/)?/, "")
                      .replace(/\/$/, "")}
                  </b>
                </span>
                <ArrowRight aria-hidden="true" className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </aside>

      <section className="flex flex-col gap-2 p-7 sm:p-12">
        <h2 className="font-display text-3xl font-bold tracking-tight">send a message.</h2>
        <p className="mb-4 text-[15px] text-muted-foreground">All fields are required.</p>
        <ContactForm />
      </section>
    </article>
  );
}

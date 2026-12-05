"use client";

import { Experience } from "@/lib/schemas";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { ExperienceBody } from "./TimelineItem";

const DOT_TOP = 28; // px from the top of each entry to its dot on the line (matches top-7)
const yearOf = (date?: string) => date?.split(" ").pop();
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Still going if there's no end date, or it ends after today ("May 2027" counts to the end of May).
export function isOngoing(end: string | undefined, today = new Date()) {
  if (!end) return true;
  const [first, second] = end.split(" ");
  const month = second ? MONTHS.indexOf(first.slice(0, 3)) : 11;
  const year = Number(second ?? first);
  if (Number.isNaN(year)) return false;
  return new Date(year, month + 1, 1) > today;
}

interface Props {
  items: Experience[]; // newest first: future at the top, past at the bottom
}

const RISE_MS = 2400; // how long the light takes to climb from past to present

// A line that fills from the bottom (past) up to "present" once it comes into view,
// like a thermometer rising, lighting each stop it passes.
export default function EducationPath({ items }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0); // 0..1 of the line lit, from the bottom
  const [height, setHeight] = useState(0);
  const [dots, setDots] = useState<number[]>([]);

  // measure the line and where each stop's dot sits on it
  useEffect(() => {
    const el = wrap.current!;
    const measure = () => {
      // exact (sub-pixel) sizes, so the light lands dead centre on a stop
      const box = el.getBoundingClientRect();
      setHeight(box.height);
      setDots(
        [...el.querySelectorAll<HTMLElement>(":scope > ol > li")].map(
          (li) => li.getBoundingClientRect().top - box.top + DOT_TOP,
        ),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // rise once, the first time the path is on screen
  useEffect(() => {
    const el = wrap.current!;
    let raf = 0;
    const rise = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setProgress(1);
      const t0 = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / RISE_MS);
        setProgress(1 - (1 - t) ** 3); // ease out: fast start, settles at the top
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          rise();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  // the light stops at "now": on the latest stop while it's still going, past it once it has ended;
  // the rest of the line, up to "Future", stays dark
  const ongoing = items.length > 0 && isOngoing(items[0].end);
  const top = dots[0] ?? 0;
  const target = ongoing ? height - top : height - top / 2;
  const fill = progress * target; // px of line lit, from the bottom
  const arrived = progress >= 1;
  const lineX = "left-[19px] md:left-1/2";

  return (
    <div ref={wrap} className="relative py-14">
      {/* track, lit part with its glowing "present" head, and the future/past caps */}
      <div aria-hidden="true" className={cn("absolute inset-y-0 w-[3px] -translate-x-1/2 rounded-full bg-border", lineX)} />
      <div
        aria-hidden="true"
        style={{ height: fill }}
        className={cn("absolute bottom-0 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-t from-primary/10 to-primary", lineX)}
      />
      {/* the glowing head: positioned exactly like the stop dots (same classes), so it lands dead centre */}
      <span
        aria-hidden="true"
        style={{ bottom: fill }}
        className={cn("absolute z-10 size-4 -translate-x-1/2 translate-y-1/2", lineX)}
      >
        <span className="absolute inset-0 rounded-full bg-primary shadow-[0_0_18px_7px_hsl(var(--primary)/0.55)]" />
        <span
          className={cn(
            "absolute bottom-[calc(100%+6px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-primary bg-background px-2.5 py-0.5 text-xs font-medium text-primary shadow-[0_0_14px_3px_hsl(var(--primary)/0.45)] transition-opacity duration-500",
            arrived ? "opacity-100" : "opacity-0",
          )}
        >
          Present
        </span>
      </span>
      <span className={cn("absolute bottom-0 z-20 -translate-x-1/2 translate-y-1/2 rounded-full border bg-background px-2.5 py-0.5 text-xs text-muted-foreground", lineX)}>
        Past
      </span>
      <span className={cn("absolute top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border bg-background px-2.5 py-0.5 text-xs text-muted-foreground", lineX)}>
        Future
      </span>

      <ol className="flex flex-col gap-12">
        {items.map((exp, i) => {
          const lit = dots[i] !== undefined && fill >= height - dots[i];
          const right = i % 2 === 1;
          // the stop the light ends on hides its own dot once the head lands, so only one circle is ever there
          const landing = ongoing && i === 0;
          return (
            <li key={exp.name} className="relative pl-12 md:grid md:grid-cols-2 md:gap-20 md:pl-0">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-7 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-background",
                  lineX,
                  lit && "border-primary bg-primary shadow-[0_0_12px_4px_hsl(var(--primary)/0.5)]",
                  landing && arrived && "invisible",
                )}
              />
              {/* the years, large, on the free side of the line (wide screens) */}
              <p
                className={cn(
                  "hidden pt-3 font-display text-3xl font-bold tracking-tight transition-colors duration-500 md:row-start-1 md:flex",
                  right ? "md:col-start-1 md:justify-end" : "md:col-start-2",
                  lit ? "text-primary" : "text-muted-foreground/50",
                )}
              >
                {yearOf(exp.start)} – {yearOf(exp.end) ?? "now"}
              </p>
              <div
                className={cn(
                  "rounded-3xl border bg-card p-5 transition-colors duration-500 sm:p-6 md:row-start-1",
                  right ? "md:col-start-2" : "md:col-start-1",
                  lit && "border-primary/60",
                )}
              >
                <ExperienceBody experience={exp} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

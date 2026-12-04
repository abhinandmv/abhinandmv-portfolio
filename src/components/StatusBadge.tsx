"use client";

import { useState } from "react";

const lines = [
  "Probably debugging something right now",
  "Works best after midnight",
  "Refactoring things that already work",
  'git commit -m "final final v2"',
  "Turning coffee into commits",
  "It works on my machine",
];

export default function StatusBadge() {
  const [i, setI] = useState(0);

  return (
    <button
      type="button"
      title="Click for another"
      onClick={() => setI((i + 1) % lines.length)}
      className="absolute -left-4 bottom-6 z-10 flex items-center gap-2.5 rounded-2xl border bg-background px-3.5 py-2.5 text-left text-sm font-medium transition-[transform,border-color] hover:-translate-y-0.5 hover:border-primary motion-reduce:transition-none max-sm:left-3"
    >
      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-green-500" />
      <span aria-live="polite">{lines[i]}</span>
    </button>
  );
}

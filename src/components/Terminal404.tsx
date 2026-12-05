"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const TICK_MS = 45; // one typed character
const PAUSE = 10; // ticks between a command and its output
const DIRS = [
  { name: "home", href: "/" },
  { name: "projects", href: "/projects" },
  { name: "apps", href: "/products" },
  { name: "blog", href: "/blog" },
  { name: "contact", href: "/contact" },
];

// Which parts of the script are on screen after `tick` ticks.
export function frame(tick: number, cmd1: string, cmd2: string) {
  const out1At = cmd1.length + PAUSE;
  const cmd2At = out1At + PAUSE;
  const lsAt = cmd2At + cmd2.length + PAUSE;
  return {
    cmd1: cmd1.slice(0, Math.max(0, tick)),
    out1: tick >= out1At,
    cmd2: cmd2.slice(0, Math.max(0, tick - cmd2At)),
    ls: tick >= lsAt,
    done: tick >= lsAt + PAUSE,
  };
}

type Result = { go: string } | { ls: true } | { clear: true } | { text: string; error?: boolean };

// What a typed command does: "cd apps", "apps", "cd /apps/" and "cd ~" all work like a real shell would.
export function run(line: string): Result | null {
  const [cmd, arg] = line.trim().split(/\s+/);
  if (!cmd) return null;
  if (cmd === "ls") return { ls: true };
  if (cmd === "clear") return { clear: true };
  if (cmd === "help") return { text: "try: cd projects, ls, clear" };
  const isCd = cmd === "cd";
  const target = isCd ? (arg ?? "~") : cmd;
  const name = target.toLowerCase().replace(/^~?\/?/, "").replace(/\/$/, "");
  if (name === "" || name === ".." || name === "home") return { go: "/" };
  const dir = DIRS.find((d) => d.name === name);
  if (dir) return { go: dir.href };
  return isCd
    ? { text: `cd: no such file or directory: ${target}`, error: true }
    : { text: `command not found: ${cmd}. try: cd projects`, error: true };
}

function Ls() {
  return (
    <nav aria-label="Pages" className="flex flex-wrap gap-x-5 gap-y-1">
      {DIRS.map((d) => (
        <Link
          key={d.href}
          href={d.href}
          className="font-semibold text-sky-400 underline-offset-4 hover:text-sky-300 hover:underline"
        >
          {d.name}/
        </Link>
      ))}
    </nav>
  );
}

function Ps1() {
  return (
    <>
      <span className="text-emerald-400">abhinand</span>
      <span className="text-zinc-500">:</span>
      <span className="text-sky-400">~</span>
      <span className="text-zinc-500">$ </span>
    </>
  );
}

function Prompt({ children, cursor }: { children?: React.ReactNode; cursor?: boolean }) {
  return (
    <div className="whitespace-pre-wrap break-all">
      <Ps1 />
      {children}
      {cursor && <span aria-hidden="true" className="cursor-blink ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-zinc-200" />}
    </div>
  );
}

export default function Terminal404() {
  const raw = usePathname() || "/";
  // long addresses are cut short so the typing never drags on
  const path = raw.length > 28 ? raw.slice(0, 27) + "…" : raw;
  const cmd1 = `cd ${path}`;
  const cmd2 = "ls ~";
  const [tick, setTick] = useState(0);
  const [history, setHistory] = useState<{ line: string; res: Result }[]>([]);
  const [input, setInput] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const router = useRouter();
  // only mouse/trackpad devices get a prompt to type into; phones and tablets stop at the links
  const [canType, setCanType] = useState(false);
  useEffect(() => setCanType(window.matchMedia("(hover: hover) and (pointer: fine)").matches), []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = run(input);
    setInput("");
    if (!res) return;
    if ("clear" in res) return setHistory([]);
    setHistory((h) => [...h, { line: input, res }].slice(-6));
    if ("go" in res) router.push(res.go);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTick(Number.MAX_SAFE_INTEGER);
      return;
    }
    // stop ticking once the whole script is on screen
    const end = cmd1.length + cmd2.length + PAUSE * 4;
    let t = 0;
    const id = setInterval(() => {
      setTick(++t);
      if (t >= end) clearInterval(id);
    }, TICK_MS);
    return () => clearInterval(id);
  }, [cmd1, cmd2]);

  const f = frame(tick, cmd1, cmd2);

  // on computers, drop the cursor into the prompt as soon as the script ends, so it's clearly typeable
  useEffect(() => {
    if (f.done && canType) field.current?.focus({ preventScroll: true });
  }, [f.done, canType]);

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-200 shadow-2xl">
      <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate font-mono text-xs text-zinc-500">abhinand@portfolio: ~</span>
      </div>
      {/* clicking anywhere in the window puts you in the prompt */}
      <div
        onClick={() => f.done && canType && field.current?.focus()}
        className="min-h-[200px] space-y-1.5 p-5 font-mono text-sm leading-relaxed sm:text-[15px]"
      >
        <Prompt cursor={!f.cmd2 && !f.out1}>{f.cmd1}</Prompt>
        {f.out1 && (
          <div className="break-all text-rose-400">cd: no such file or directory: {path}</div>
        )}
        {f.out1 && <Prompt cursor={!f.ls}>{f.cmd2}</Prompt>}
        {f.ls && <Ls />}
        <div aria-live="polite" className="space-y-1.5">
          {history.map((h, i) => (
            <div key={i} className="space-y-1.5">
              <Prompt>{h.line}</Prompt>
              {"ls" in h.res && <Ls />}
              {"text" in h.res && (
                <div className={h.res.error ? "break-all text-rose-400" : "text-zinc-400"}>{h.res.text}</div>
              )}
              {"go" in h.res && <div className="text-zinc-400">opening {h.res.go}...</div>}
            </div>
          ))}
        </div>
        {f.done && canType && (
          <form onSubmit={submit} className="relative">
            {/* what you type shows in the line with a blinking block cursor; the real input stays invisible */}
            <Prompt cursor>{input}</Prompt>
            <input
              ref={field}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Type a command, like cd projects"
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              className="absolute inset-0 size-full cursor-text opacity-0"
            />
          </form>
        )}
      </div>
    </div>
  );
}

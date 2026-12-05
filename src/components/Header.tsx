"use client";

import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  {
    name: "home",
    href: "/",
  },
  {
    name: "projects",
    href: "/projects",
  },
  {
    name: "education",
    href: "/education",
  },
  {
    name: "certifications",
    href: "/certifications",
  },
  {
    name: "publications",
    href: "/publications",
  },
  {
    name: "blog",
    href: "/blog",
  },
  {
    // label only: the URL stays /products because the store listings link to its privacy pages
    name: "apps",
    href: "/products",
  },
  {
    name: "contact",
    href: "/contact",
  },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md">
      <nav className="container-page flex h-16 items-center gap-4">
        <Link
          href="/"
          className="shrink-0 font-display text-xl font-bold tracking-tight"
        >
          abhinand<span className="text-primary">.</span>
        </Link>

        {/* Desktop: all links inline */}
        <ul className="ml-auto hidden items-center gap-0.5 lg:flex">
          {navLinks.map((nav) => {
            const active = isActive(pathname, nav.href);
            return (
              <li key={nav.href}>
                <Link
                  href={nav.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block whitespace-nowrap rounded-lg px-3 py-2 text-sm transition-colors",
                    active
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {nav.name}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
          <ThemeToggle />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-xl border transition-colors hover:border-primary hover:text-primary lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">
              {menuOpen ? "Close menu" : "Open menu"}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile: dropdown panel */}
      {menuOpen && (
        <ul
          id="mobile-nav"
          className="container-page grid grid-cols-2 gap-1 pb-4 animate-in fade-in slide-in-from-top-2 lg:hidden"
        >
          {navLinks.map((nav) => {
            const active = isActive(pathname, nav.href);
            return (
              <li key={nav.href}>
                <Link
                  href={nav.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "block rounded-xl px-4 py-3 text-sm transition-colors",
                    active
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground active:bg-muted",
                  )}
                >
                  {nav.name}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </header>
  );
}

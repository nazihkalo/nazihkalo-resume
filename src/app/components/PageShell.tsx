"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, MailIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { RESUME_DATA } from "@/data/resume-data";

export interface PageSection {
  id: string;
  label: string;
}

interface PageShellProps {
  /** Sections of this page, in order. Each id must match an element id. */
  sections: readonly PageSection[];
  /** Link to the other page, shown under the section list */
  crossLink: { href: string; label: string };
  children: React.ReactNode;
}

/**
 * Tracks which section is in the upper part of the viewport
 */
function useActiveSection(sections: readonly PageSection[]) {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-15% 0px -75% 0px" },
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    // The last section can be too short to reach the observed band.
    function onScroll() {
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom) setActive(sections[sections.length - 1].id);
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [sections]);

  return active;
}

export function SocialLinks({ className }: { className?: string }) {
  const { email, social } = RESUME_DATA.contact;
  const linkClass =
    "flex size-8 items-center justify-center rounded-md text-gray-500 transition-colors hover:bg-brand-soft hover:text-brand";

  return (
    <ul className={cn("flex list-none gap-x-1 p-0", className)}>
      <li>
        <a className={linkClass} href={`mailto:${email}`} aria-label="Email">
          <MailIcon className="size-4 shrink-0" aria-hidden="true" />
        </a>
      </li>
      {social.map(({ name, url, icon: Icon }) => (
        <li key={name}>
          <a
            className={linkClass}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Page frame: a sticky table of contents on the left at desktop widths,
 * a compact top bar below that. Both are hidden in print.
 */
export function PageShell({ sections, crossLink, children }: PageShellProps) {
  const active = useActiveSection(sections);
  const currentRole = RESUME_DATA.work[0];

  return (
    <div className="mx-auto max-w-6xl lg:flex print:block">
      <header className="sticky top-0 z-30 border-b bg-white/90 backdrop-blur lg:hidden print:hidden">
        <nav
          className="flex items-center gap-x-5 overflow-x-auto px-5 py-3 text-sm"
          aria-label="Sections"
        >
          <Link href="/" className="shrink-0 font-semibold">
            {RESUME_DATA.name}
          </Link>
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={cn(
                "shrink-0 text-gray-500",
                active === id && "font-medium text-brand",
              )}
            >
              {label}
            </a>
          ))}
          <Link href={crossLink.href} className="shrink-0 text-gray-500">
            {crossLink.label}
          </Link>
        </nav>
      </header>

      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r px-8 py-12 lg:flex print:hidden">
        <div className="space-y-10">
          <Link href="/" className="block space-y-4">
            <Image
              src={RESUME_DATA.avatarUrl}
              alt=""
              width={64}
              height={64}
              priority
              className="size-16 rounded-full object-cover"
            />
            <div className="space-y-1">
              <p className="text-lg font-semibold leading-tight">
                {RESUME_DATA.name}
              </p>
              <p className="font-mono text-xs leading-relaxed text-gray-500">
                {currentRole.title}
                <br />
                {currentRole.company}
              </p>
            </div>
          </Link>

          <nav aria-label="Sections">
            <ul className="list-none space-y-1 p-0 text-sm">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className={cn(
                      "flex items-center gap-x-3 py-1 text-gray-500 transition-colors hover:text-foreground",
                      active === id && "font-medium text-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "h-px w-4 bg-gray-300 transition-all",
                        active === id && "w-8 bg-brand",
                      )}
                      aria-hidden="true"
                    />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <Link
              href={crossLink.href}
              className="mt-6 inline-flex items-center gap-x-1 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors hover:border-brand hover:text-brand"
            >
              {crossLink.label}
              <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
            </Link>
          </nav>
        </div>

        <div className="space-y-2">
          <SocialLinks className="-ml-2" />
          <p className="font-mono text-xs text-gray-500">
            {RESUME_DATA.location}
          </p>
        </div>
      </aside>

      <main
        id="main-content"
        className="min-w-0 flex-1 px-5 pb-24 pt-10 lg:px-14 lg:pt-16 print:p-0"
      >
        {children}
      </main>
    </div>
  );
}

import Link from "next/link";
import { CommandMenu } from "@/components/command-menu";
import { RESUME_DATA } from "@/data/resume-data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
] as const;

const commandMenuLinks = RESUME_DATA.contact.social.map(({ url, name }) => ({
  url,
  title: name,
}));

/**
 * Top navigation and command menu shared by every page. Hidden in print.
 */
export function SiteNav() {
  return (
    <div className="print:hidden">
      <nav
        className="mx-auto flex w-full max-w-4xl gap-x-5 px-4 pt-6 font-mono text-sm md:px-8"
        aria-label="Main"
      >
        {NAV_LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="text-foreground/70 hover:text-foreground hover:underline"
          >
            {label}
          </Link>
        ))}
      </nav>
      <CommandMenu links={commandMenuLinks} />
    </div>
  );
}

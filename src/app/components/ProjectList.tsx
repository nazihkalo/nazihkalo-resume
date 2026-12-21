import { RESUME_DATA } from "@/data/resume-data";

type Project = (typeof RESUME_DATA)["projects"][number];

const GROUPS = [
  { kind: "applied", heading: "Applied AI" },
  { kind: "training", heading: "Model training" },
] as const;

function ProjectLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      className="underline underline-offset-4 hover:text-foreground/70"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const { title, year, description, techStack, link } = project;

  return (
    <li className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[3rem_1fr]">
      <span className="pt-0.5 font-mono text-sm tabular-nums text-gray-500">
        {year}
      </span>
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h4 className="font-semibold">{title}</h4>
          <div className="flex gap-x-3 text-sm">
            <ProjectLink href={link.href}>{link.label}</ProjectLink>
            {"source" in project && (
              <ProjectLink href={project.source}>Code</ProjectLink>
            )}
          </div>
        </div>
        <p className="text-pretty text-sm leading-relaxed text-foreground/80">
          {description}
        </p>
        <p className="font-mono text-xs text-gray-500">
          {techStack.join(", ")}
        </p>
      </div>
    </li>
  );
}

/**
 * Landing page project list, grouped by the kind of work
 */
export function ProjectList() {
  return (
    <section id="projects" className="scroll-mt-8 space-y-6">
      <h2 className="text-xl font-bold">Projects</h2>
      {GROUPS.map(({ kind, heading }) => (
        <div key={kind}>
          <h3 className="border-b pb-2 font-mono text-sm text-foreground/80">
            {heading}
          </h3>
          <ul className="list-none divide-y p-0">
            {RESUME_DATA.projects
              .filter((project) => project.kind === kind)
              .map((project) => (
                <ProjectRow key={project.title} project={project} />
              ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

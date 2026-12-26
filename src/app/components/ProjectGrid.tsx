import Image from "next/image";
import { ExternalLinkIcon, FileTextIcon, Gamepad2Icon, PlayIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GitHubIcon, ProductHuntIcon } from "@/components/icons";
import { RESUME_DATA } from "@/data/resume-data";

type Project = (typeof RESUME_DATA)["projects"][number];
type LinkIcon = React.ComponentType<{ className?: string }>;

const GROUPS = [
  { kind: "applied", heading: "Applied AI" },
  { kind: "training", heading: "Model training" },
  { kind: "game", heading: "Games" },
] as const;

type ProjectLinkLabel = Extract<Project, { link: unknown }>["link"]["label"];

const LINK_ICONS: Record<ProjectLinkLabel | "Product Hunt", LinkIcon> = {
  "Live app": ExternalLinkIcon,
  "Demo video": PlayIcon,
  "Play game": Gamepad2Icon,
  "Write-up": FileTextIcon,
  Code: GitHubIcon,
  "Product Hunt": ProductHuntIcon,
};

/** Top-ranked pitch and its scores from the last optimizer run in the repo */
function PitchTile() {
  return (
    <figure className="flex size-full flex-col justify-center gap-y-3 bg-brand-soft px-6">
      <blockquote className="text-balance font-medium leading-snug text-foreground/90">
        &ldquo;For people who still value craft: refined fountain style that
        makes every note feel deliberate.&rdquo;
      </blockquote>
      <figcaption className="font-mono text-[11px] text-brand">
        Top-ranked pitch: $50 median price, 80% would buy
      </figcaption>
    </figure>
  );
}

const USERS = [22, 50, 78, 106];
const ITEMS = [16, 40, 64, 88, 112];
const TRADES = [
  [0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3], [3, 3], [3, 4], [0, 2],
];

/** Users on the left, collections on the right; the dashed edge is a recommendation */
function RecommenderTile() {
  return (
    <div className="flex size-full items-center justify-center bg-brand-soft">
      <svg viewBox="0 0 220 128" className="h-4/5" aria-hidden="true">
        {TRADES.map(([user, item]) => (
          <line
            key={`${user}-${item}`}
            x1={50}
            y1={USERS[user]}
            x2={170}
            y2={ITEMS[item]}
            className="stroke-brand/30"
            strokeWidth={1.5}
          />
        ))}
        <line
          x1={50}
          y1={USERS[1]}
          x2={170}
          y2={ITEMS[3]}
          className="stroke-brand"
          strokeWidth={2}
          strokeDasharray="5 4"
        />
        {USERS.map((y) => (
          <circle key={y} cx={50} cy={y} r={7} className="fill-brand" />
        ))}
        {ITEMS.map((y) => (
          <rect
            key={y}
            x={163}
            y={y - 7}
            width={14}
            height={14}
            rx={3}
            className="fill-white stroke-brand"
            strokeWidth={1.5}
          />
        ))}
      </svg>
    </div>
  );
}

/** Shown in place of a screenshot for projects that have none */
const TILES: Partial<Record<Project["title"], () => JSX.Element>> = {
  "Sell This Pen": PitchTile,
  "NFT Recommendation Engine": RecommenderTile,
};

function ProjectLink({ href, label }: { href: string; label: string }) {
  const Icon = LINK_ICONS[label as keyof typeof LINK_ICONS];

  return (
    <a
      className="inline-flex items-center gap-x-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors hover:border-brand hover:text-brand"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {label}
    </a>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if ("image" in project) {
    return (
      <Image
        src={project.image}
        alt=""
        fill
        sizes="(min-width: 640px) 400px, 100vw"
        className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    );
  }

  const Tile = TILES[project.title];
  return Tile ? <Tile /> : <div className="size-full bg-brand-soft" />;
}

function ProjectCard({ project }: { project: Project }) {
  const { title, year, description, techStack } = project;
  const link = "link" in project ? project.link : undefined;
  const visualClass =
    "relative block aspect-video overflow-hidden border-b bg-gray-50";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-white transition-shadow hover:shadow-md">
      {link ? (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className={visualClass}
        >
          <ProjectVisual project={project} />
        </a>
      ) : (
        <div className={visualClass}>
          <ProjectVisual project={project} />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-y-3 p-4">
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-x-3">
            <h4 className="font-semibold leading-snug">{title}</h4>
            <span className="font-mono text-xs tabular-nums text-gray-500">
              {year}
            </span>
          </div>
          <p className="text-pretty text-sm leading-relaxed text-foreground/80">
            {description}
          </p>
        </div>
        <ul className="flex list-none flex-wrap gap-1 p-0" aria-label="Topics">
          {techStack.map((tag) => (
            <li key={tag}>
              <Badge variant="secondary" className="px-1.5 text-[11px] font-medium">
                {tag}
              </Badge>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-1 empty:hidden">
          {link && <ProjectLink href={link.href} label={link.label} />}
          {"launch" in project && (
            <ProjectLink href={project.launch} label="Product Hunt" />
          )}
          {"source" in project && (
            <ProjectLink href={project.source} label="Code" />
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * Landing page project cards, grouped by the kind of work
 */
export function ProjectGrid() {
  return (
    <div className="space-y-10">
      {GROUPS.map(({ kind, heading }) => (
        <div key={kind} className="space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-gray-500">
            {heading}
          </h3>
          <ul className="grid list-none gap-5 p-0 sm:grid-cols-2">
            {RESUME_DATA.projects
              .filter((project) => project.kind === kind)
              .map((project) => (
                <li key={project.title}>
                  <ProjectCard project={project} />
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

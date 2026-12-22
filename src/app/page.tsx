import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { SimulationPanel } from "@/components/SimulationPanel";
import { RESUME_DATA } from "@/data/resume-data";
import { PageShell, SocialLinks } from "./components/PageShell";
import { ProjectGrid } from "./components/ProjectGrid";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "playground", label: "Playground" },
] as const;

const SECTION_CLASS = "scroll-mt-20 lg:scroll-mt-16";

/** Intro text with the current company's name replaced by its logo and link */
function Intro() {
  const { company, link, logo } = RESUME_DATA.work[0];
  const [before, ...after] = RESUME_DATA.intro.split(company);

  if (after.length === 0) return <>{before}</>;

  return (
    <>
      {before}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="whitespace-nowrap font-medium text-foreground underline decoration-gray-300 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
      >
        <Image
          src={logo}
          alt=""
          width={20}
          height={20}
          className="mr-1.5 inline-block size-5 align-[-0.2em]"
        />
        {company}
      </a>
      {after.join(company)}
    </>
  );
}

function PreviousCompany({
  company,
  link,
  logo,
}: (typeof RESUME_DATA)["work"][number]) {
  const className = "inline-flex items-center gap-x-1.5";
  const content = (
    <>
      <Image
        src={logo}
        alt=""
        width={16}
        height={16}
        className="size-4 rounded-sm"
      />
      {company}
    </>
  );

  if (!link) return <span className={className}>{content}</span>;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className} underline decoration-gray-300 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand`}
    >
      {content}
    </a>
  );
}

function About() {
  const previousRoles = RESUME_DATA.work.slice(1);

  return (
    <section id="about" className={`${SECTION_CLASS} space-y-6`}>
      <Image
        src={RESUME_DATA.avatarUrl}
        alt=""
        width={72}
        height={72}
        priority
        className="size-[72px] rounded-full object-cover lg:hidden"
      />
      <h1 className="max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
        {RESUME_DATA.headline}
      </h1>
      <p className="max-w-xl text-pretty text-lg leading-relaxed text-foreground/80">
        <Intro />
      </p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
        <span className="font-mono text-xs uppercase tracking-widest">
          Previously
        </span>
        {previousRoles.map((role) => (
          <PreviousCompany key={role.company} {...role} />
        ))}
      </div>
      <SocialLinks className="-ml-2 lg:hidden" />
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className={`${SECTION_CLASS} space-y-6`}>
      <div className="flex items-baseline justify-between">
        <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
        <Link
          href="/resume"
          className="inline-flex items-center gap-x-1 text-sm font-medium hover:text-brand"
        >
          Full resume
          <ArrowRightIcon className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
      <ol className="list-none space-y-6 border-l p-0">
        {RESUME_DATA.work.map((job, index) => (
          <li key={job.company} className="relative space-y-1 pl-6">
            <span
              className={`absolute -left-[5px] top-1 size-[9px] rounded-full ring-4 ring-white ${
                index === 0 ? "bg-brand" : "bg-gray-300"
              }`}
              aria-hidden="true"
            />
            <p className="font-mono text-xs tabular-nums text-gray-500">
              {job.start === job.end ? job.start : `${job.start} - ${job.end}`}
            </p>
            <h3 className="flex flex-wrap items-center gap-x-2 font-semibold">
              <Image
                src={job.logo}
                alt=""
                width={16}
                height={16}
                className="size-4 rounded-sm"
              />
              {job.company}
              <span className="font-normal text-foreground/80">
                {job.title}
              </span>
            </h3>
            <p className="text-sm text-foreground/80">{job.highlight}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Playground() {
  return (
    <section
      id="playground"
      className={`${SECTION_CLASS} hidden space-y-6 md:block motion-reduce:hidden`}
    >
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight">Playground</h2>
        <p className="max-w-xl text-sm text-foreground/80">
          Live simulations compared with their theoretical distributions. Drag
          the sliders to change the parameters.
        </p>
      </div>
      <SimulationPanel />
    </section>
  );
}

export default function HomePage() {
  return (
    <PageShell
      sections={SECTIONS}
      crossLink={{ href: "/resume", label: "Resume" }}
    >
      <div className="max-w-[52rem] space-y-24">
        <About />
        <section id="projects" className={`${SECTION_CLASS} space-y-6`}>
          <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
          <ProjectGrid />
        </section>
        <Experience />
        <Playground />
      </div>
    </PageShell>
  );
}

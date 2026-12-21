import Image from "next/image";
import Link from "next/link";
import { SimulationPanel } from "@/components/SimulationPanel";
import { RESUME_DATA } from "@/data/resume-data";
import { ContactButtons, LocationLink } from "./components/Header";
import { ProjectList } from "./components/ProjectList";
import { SiteNav } from "./components/SiteNav";

function Intro() {
  return (
    <section className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
      <div className="max-w-2xl space-y-4">
        <h1 className="text-3xl font-bold">{RESUME_DATA.name}</h1>
        <p className="text-balance text-lg leading-snug">
          I build LLM agents, and the evaluation and data systems that make them
          reliable.
        </p>
        {RESUME_DATA.intro.map((paragraph) => (
          <p
            key={paragraph}
            className="text-pretty leading-relaxed text-foreground/80"
          >
            {paragraph}
          </p>
        ))}
        <LocationLink
          location={RESUME_DATA.location}
          locationLink={RESUME_DATA.locationLink}
        />
        <ContactButtons contact={RESUME_DATA.contact} />
      </div>
      <Image
        src={RESUME_DATA.avatarUrl}
        alt={RESUME_DATA.name}
        width={144}
        height={144}
        priority
        className="size-28 shrink-0 rounded-xl object-cover sm:size-36"
      />
    </section>
  );
}

function Experience() {
  return (
    <section className="space-y-2">
      <div className="flex items-baseline justify-between border-b pb-2">
        <h2 className="text-xl font-bold">Experience</h2>
        <Link
          href="/resume"
          className="text-sm underline underline-offset-4 hover:text-foreground/70"
        >
          Full resume
        </Link>
      </div>
      <ul className="list-none divide-y p-0">
        {RESUME_DATA.work.map((job) => (
          <li key={job.company} className="space-y-1 py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="flex items-center gap-x-2 font-semibold">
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
              <span className="text-sm tabular-nums text-gray-500">
                {job.start === job.end ? job.start : `${job.start} - ${job.end}`}
              </span>
            </div>
            <p className="text-sm text-foreground/80">{job.highlight}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Playground() {
  return (
    <section className="hidden space-y-4 md:block motion-reduce:hidden">
      <div className="space-y-1">
        <h2 className="text-xl font-bold">Playground</h2>
        <p className="text-sm text-foreground/80">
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
    <>
      <SiteNav />
      <main
        id="main-content"
        className="mx-auto w-full max-w-4xl space-y-16 px-4 pb-24 pt-12 md:px-8"
      >
        <Intro />
        <ProjectList />
        <Experience />
        <Playground />
      </main>
    </>
  );
}

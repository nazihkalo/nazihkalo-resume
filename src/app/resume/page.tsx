import { Metadata } from "next";
import { RESUME_DATA } from "@/data/resume-data";
import { Education } from "../components/Education";
import { Header } from "../components/Header";
import { PageShell } from "../components/PageShell";
import { PrintButton } from "../components/PrintButton";
import { Projects } from "../components/Projects";
import { Skills } from "../components/Skills";
import { Summary } from "../components/Summary";
import { WorkExperience } from "../components/WorkExperience";

export const metadata: Metadata = {
  title: "Resume",
  alternates: { canonical: "/resume" },
};

const SECTIONS = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
] as const;

const SECTION_CLASS = "scroll-mt-20 lg:scroll-mt-16";

export default function ResumePage() {
  return (
    <PageShell sections={SECTIONS} crossLink={{ href: "/", label: "Home" }}>
      <div className="max-w-[52rem] space-y-8 print:max-w-none print:space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <h1 className="text-3xl font-semibold tracking-tight">Resume</h1>
          <PrintButton />
        </div>

        {/* Name, contact details and summary appear only in the printed copy;
            on screen the sidebar and landing page already carry them. */}
        <div className="hidden space-y-4 print:block">
          <Header />
          <Summary summary={RESUME_DATA.summary} />
        </div>

        <div id="experience" className={SECTION_CLASS}>
          <WorkExperience work={RESUME_DATA.work} />
        </div>
        <div id="education" className={SECTION_CLASS}>
          <Education education={RESUME_DATA.education} />
        </div>
        <div id="skills" className={SECTION_CLASS}>
          <Skills skills={RESUME_DATA.skills} />
        </div>
        <div id="projects" className={SECTION_CLASS}>
          <Projects
            projects={RESUME_DATA.projects.filter((p) => p.onResume)}
          />
        </div>
      </div>
    </PageShell>
  );
}

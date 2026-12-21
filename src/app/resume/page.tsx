import { Metadata } from "next";
import { RESUME_DATA } from "@/data/resume-data";
import { Education } from "../components/Education";
import { Header } from "../components/Header";
import { Projects } from "../components/Projects";
import { SiteNav } from "../components/SiteNav";
import { Skills } from "../components/Skills";
import { Summary } from "../components/Summary";
import { WorkExperience } from "../components/WorkExperience";

export const metadata: Metadata = {
  title: "Resume",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <>
      <SiteNav />
      <main
        id="main-content"
        className="mx-auto w-full max-w-4xl px-4 pb-24 pt-12 print:p-0 md:px-8"
      >
        <section
          className="space-y-8 bg-white print:space-y-4"
          aria-label="Resume content"
        >
          <Header />
          <Summary summary={RESUME_DATA.summary} />
          <WorkExperience work={RESUME_DATA.work} />
          <Education education={RESUME_DATA.education} />
          <Skills skills={RESUME_DATA.skills} />
          <Projects
            projects={RESUME_DATA.projects.filter((p) => p.onResume)}
          />
        </section>
      </main>
    </>
  );
}

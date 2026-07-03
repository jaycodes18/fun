import SectionHeading from "./ui/SectionHeading";
import { StaggerGroup, StaggerChild } from "./ui/Reveal";
import Placeholder from "./ui/Placeholder";
import { values } from "../lib/content";
import { site } from "../lib/config";

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="container-max section-pad">
        <SectionHeading
          eyebrow="About"
          title="What is STEMinate Texas?"
          intro={
            <>
              STEMinate Texas is the Texas chapter of{" "}
              <Placeholder value={site.parentOrgName} className="text-ink" />, a
              student-led STEM nonprofit making hands-on STEM accessible to every
              high schooler — no experience or expensive equipment required.
              We're just getting started: launching chapters across the state and
              building a team of students who want to create the opportunities
              they wish they'd had.
            </>
          }
        />

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <StaggerChild key={v.title}>
                <article className="glass-card h-full p-7">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl2 border border-glass-border bg-primary/10 text-primary-glow">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="text-lg font-semibold text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {v.body}
                  </p>
                </article>
              </StaggerChild>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

import SectionHeading from "./ui/SectionHeading";
import { StaggerGroup, StaggerChild } from "./ui/Reveal";
import { whatWeDo } from "../lib/content";

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="container-max section-pad">
        <SectionHeading
          eyebrow="What We Do"
          title="Four ways students build with us"
          intro="Every program is free, beginner-first, and designed to get students making real things — fast."
        />

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whatWeDo.map((c) => {
            const Icon = c.icon;
            return (
              <StaggerChild key={c.title}>
                <article className="glass-card group h-full p-7">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl2 border border-glass-border bg-white/[0.03] text-primary-glow transition-colors duration-500 group-hover:text-accent-glow">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="text-lg font-semibold text-ink">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {c.body}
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

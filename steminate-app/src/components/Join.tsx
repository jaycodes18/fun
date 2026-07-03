import { Crown } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { Reveal, StaggerGroup, StaggerChild } from "./ui/Reveal";
import Button from "./ui/Button";
import { roles } from "../lib/content";
import { site, hrefOr } from "../lib/config";

export default function Join() {
  return (
    <section id="join" className="relative scroll-mt-24 py-24 md:py-32">
      {/* soft accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 80% 20%, rgba(255,77,77,0.08), transparent 70%)",
        }}
      />
      <div className="container-max section-pad relative">
        <SectionHeading
          eyebrow="Join"
          title="Join the founding team"
          intro="This isn't joining another club — it's helping start one. Pick the role that fits you and shape what STEMinate becomes in Texas. It's a real leadership role that looks great on college applications."
        />

        <StaggerGroup className="mt-12 flex flex-wrap gap-3" gap={0.07}>
          {roles.map((r) =>
            r.highlight ? (
              <StaggerChild key={r.label}>
                <span
                  className="group relative inline-flex items-center gap-2 rounded-full border border-accent-glow/50 bg-accent/10 px-5 py-2.5 text-sm font-semibold text-white shadow-glow-red"
                  data-cursor="hover"
                >
                  <Crown className="h-4 w-4 text-accent-glow" aria-hidden />
                  {r.label}
                  {r.note && (
                    <span className="ml-1 hidden text-xs font-normal text-ink-muted sm:inline">
                      — {r.note}
                    </span>
                  )}
                </span>
              </StaggerChild>
            ) : (
              <StaggerChild key={r.label}>
                <span className="inline-flex items-center rounded-full border border-glass-border bg-glass px-5 py-2.5 text-sm text-ink-muted transition-colors duration-300 hover:border-primary-glow/40 hover:text-ink">
                  {r.label}
                </span>
              </StaggerChild>
            ),
          )}
        </StaggerGroup>

        <Reveal className="mt-10" delay={0.1}>
          <p className="max-w-xl text-sm text-ink-muted">
            <span className="text-accent-glow">City Lead</span> — found and run
            your own city's chapter. It's the boldest role, and we'll back you the
            whole way.
          </p>
        </Reveal>

        <Reveal className="mt-8 flex flex-wrap items-center gap-4" delay={0.15}>
          <Button
            href={hrefOr(site.applicationFormUrl)}
            external
            variant="accent"
            size="lg"
            withArrow
          >
            Apply to join
          </Button>
          <Button
            href={hrefOr(site.interestFormUrl)}
            external
            variant="secondary"
            size="lg"
          >
            Just want updates?
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

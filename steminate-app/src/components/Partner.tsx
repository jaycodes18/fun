import { Building2, School, FlaskConical } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import Button from "./ui/Button";
import Placeholder from "./ui/Placeholder";
import { site, mailto, isPlaceholder } from "../lib/config";

const partners = [
  { icon: Building2, label: "Libraries" },
  { icon: School, label: "Schools" },
  { icon: FlaskConical, label: "STEM orgs" },
];

export default function Partner() {
  return (
    <section id="partner" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="container-max section-pad">
        <Reveal amount={0.2}>
          <div className="relative overflow-hidden rounded-xl2 border border-glass-border bg-glass p-8 backdrop-blur-md md:p-14">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(60% 80% at 15% 20%, rgba(31,95,209,0.16), transparent 65%)",
              }}
            />
            <div className="relative grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
              <div>
                <span className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-primary-glow/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-glow shadow-glow" />
                  Partner
                </span>
                <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
                  Partner with us
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
                  We work with libraries, schools, and STEM organizations to
                  bring free events to students. We bring the program, the
                  instructors, and the materials — you help us reach students or
                  host the space. If your organization wants to collaborate, we'd
                  love to talk.
                </p>

                <div className="mt-7">
                  <Button
                    href={mailto(
                      site.contactEmail,
                      "Partnering with STEMinate Texas",
                    )}
                    variant="primary"
                    size="lg"
                    withArrow
                  >
                    Get in touch
                  </Button>
                  {isPlaceholder(site.contactEmail) && (
                    <p className="mt-3 text-xs text-ink-faint">
                      Set the contact email in{" "}
                      <code className="text-ink-muted">src/lib/config.ts</code> (
                      <Placeholder value={site.contactEmail} />).
                    </p>
                  )}
                </div>
              </div>

              <ul className="grid gap-3">
                {partners.map((p) => {
                  const Icon = p.icon;
                  return (
                    <li
                      key={p.label}
                      className="flex items-center gap-4 rounded-xl2 border border-glass-border bg-white/[0.02] px-5 py-4"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl2 border border-glass-border bg-primary/10 text-primary-glow">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="text-sm font-medium text-ink">
                        {p.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

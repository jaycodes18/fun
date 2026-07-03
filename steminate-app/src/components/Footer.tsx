import { Mail, Instagram, Link2 } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import Placeholder from "./ui/Placeholder";
import { site, hrefOr, mailto, isPlaceholder } from "../lib/config";

export default function Footer() {
  const year = new Date().getFullYear();

  const links = [
    {
      label: "Email",
      icon: Mail,
      href: mailto(site.contactEmail),
      value: site.contactEmail,
      external: false,
    },
    {
      label: "Instagram",
      icon: Instagram,
      href: hrefOr(site.instagramUrl),
      value: site.instagramUrl,
      external: true,
    },
    {
      label: "Linktree",
      icon: Link2,
      href: hrefOr(site.linktreeUrl),
      value: site.linktreeUrl,
      external: true,
    },
  ];

  return (
    <footer className="relative border-t border-glass-border py-16">
      <div className="container-max section-pad">
        <Reveal amount={0.2}>
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
            <div className="max-w-md">
              <div className="mb-4 flex items-center gap-3">
                <img src="/logo.svg" alt="" className="h-9 w-9" />
                <span className="font-display text-[15px] font-semibold tracking-tight">
                  STEMinate<span className="text-primary-glow"> Texas</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-ink-muted">
                Questions, ideas, or want to get involved? Reach out.
              </p>
            </div>

            <ul className="flex flex-col gap-3 sm:flex-row sm:gap-6">
              {links.map((l) => {
                const Icon = l.icon;
                const disabled = l.href === "#";
                return (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(l.external && !disabled
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className={`group inline-flex items-center gap-2 text-sm transition-colors duration-300 ${
                        disabled
                          ? "text-ink-faint"
                          : "text-ink-muted hover:text-ink"
                      }`}
                      aria-disabled={disabled}
                    >
                      <Icon className="h-4 w-4 text-primary-glow" aria-hidden />
                      <span>{l.label}</span>
                      {isPlaceholder(l.value) && (
                        <Placeholder value={l.value} className="text-[11px]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-2 border-t border-glass-border pt-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} STEMinate Texas · A chapter of{" "}
            <Placeholder value={site.parentOrgName} className="text-ink-muted" />
          </p>
          <p className="text-ink-faint">
            Built by students. Launching across Texas.
          </p>
        </div>
      </div>
    </footer>
  );
}

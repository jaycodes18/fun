import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Button from "./ui/Button";
import { navLinks } from "../lib/content";
import { site, hrefOr } from "../lib/config";
import { scrollToId } from "../hooks/useSmoothScroll";
import { easePremium } from "../lib/motion";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    scrollToId(href);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: easePremium, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`transition-all duration-500 ease-premium ${
          scrolled
            ? "border-b border-glass-border bg-base/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="container-max section-pad flex h-[var(--nav-h)] items-center justify-between">
          {/* Brand */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              go("#top");
            }}
            className="group flex items-center gap-3"
            aria-label="STEMinate Texas — home"
          >
            <img
              src="/logo.svg"
              alt=""
              className="h-9 w-9 transition-transform duration-500 ease-premium group-hover:scale-110"
            />
            <span className="font-display text-[15px] font-semibold tracking-tight text-ink">
              STEMinate<span className="text-primary-glow"> Texas</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="rounded-full px-4 py-2 text-sm text-ink-muted transition-colors duration-300 hover:text-ink"
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Button
                href={hrefOr(site.applicationFormUrl)}
                external
                variant="primary"
                size="md"
              >
                Join the team
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-glass-border bg-glass text-ink lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: easePremium }}
            className="lg:hidden"
          >
            <div className="mx-4 mt-2 overflow-hidden rounded-xl2 border border-glass-border bg-base/90 p-3 backdrop-blur-xl">
              {navLinks.map((l) => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  className="block w-full rounded-lg px-4 py-3 text-left text-[15px] text-ink-muted transition-colors hover:bg-white/[0.04] hover:text-ink"
                >
                  {l.label}
                </button>
              ))}
              <div className="p-2 pt-3">
                <Button
                  href={hrefOr(site.applicationFormUrl)}
                  external
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  Join the team
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

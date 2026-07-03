import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import HeroBackground from "./hero/HeroBackground";
import Button from "./ui/Button";
import Placeholder from "./ui/Placeholder";
import { site, hrefOr } from "../lib/config";
import { easePremium } from "../lib/motion";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { scrollToId } from "../hooks/useSmoothScroll";

interface HeroProps {
  webgl: boolean;
}

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: easePremium } },
};

export default function Hero({ webgl }: HeroProps) {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Constellation recedes + dims as the hero scrolls away.
  const bgOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Background (decorative) */}
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={reduced ? undefined : { opacity: bgOpacity, scale: bgScale, y: bgY }}
      >
        <HeroBackground webgl={webgl} />
      </motion.div>

      {/* Content — always visible; entrance animation skipped under reduced motion */}
      <motion.div
        className="container-max section-pad relative z-20 pt-28 pb-20"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          variants={container}
          initial={reduced ? false : "hidden"}
          animate="show"
          className="max-w-3xl"
        >
          <motion.p
            variants={item}
            className="mb-6 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-glass-border bg-glass px-4 py-2 text-xs font-medium tracking-[0.14em] text-ink-muted backdrop-blur-md sm:text-[13px]"
          >
            <span className="h-1.5 w-1.5 animate-pulse-node rounded-full bg-accent-glow shadow-glow-red" />
            <span>
              A chapter of{" "}
              <Placeholder value={site.parentOrgName} className="text-ink" /> ·
              Launching across Texas
            </span>
          </motion.p>

          <motion.h1
            variants={item}
            className="text-balance text-4xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl"
          >
            STEM, built by students —{" "}
            <span className="gradient-text">across Texas.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            Free hackathons, coding workshops, and build nights for high
            schoolers — run by high schoolers. We're building the founding team
            right now.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button
              href={hrefOr(site.applicationFormUrl)}
              external
              variant="primary"
              size="lg"
              withArrow
            >
              Join the team
            </Button>
            <Button
              onClick={() => scrollToId("#partner")}
              variant="secondary"
              size="lg"
            >
              Partner with us
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        type="button"
        onClick={() => scrollToId("#about")}
        aria-label="Scroll to learn more"
        className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-ink-faint transition-colors duration-300 hover:text-ink-muted"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-float" />
      </motion.button>
    </section>
  );
}

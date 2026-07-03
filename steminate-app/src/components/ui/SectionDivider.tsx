import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";
import { easePremium } from "../../lib/motion";

/** Thin animated gradient divider that draws itself in on scroll. */
export default function SectionDivider() {
  const reduced = usePrefersReducedMotion();
  return (
    <div className="container-max section-pad py-2" aria-hidden>
      <motion.div
        className="divider-gradient origin-center"
        initial={reduced ? undefined : { scaleX: 0, opacity: 0 }}
        whileInView={reduced ? undefined : { scaleX: 1, opacity: 0.7 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1.1, ease: easePremium }}
      />
    </div>
  );
}

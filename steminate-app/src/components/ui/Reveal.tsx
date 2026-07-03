import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { riseIn, stagger, staggerItem } from "../../lib/motion";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

interface RevealProps {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  amount?: number;
  delay?: number;
}

/** Rise + fade an element in as it enters the viewport (once). */
export function Reveal({
  children,
  className,
  variants = riseIn,
  amount = 0.3,
  delay = 0,
}: RevealProps) {
  const reduced = usePrefersReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  amount?: number;
  gap?: number;
}

/** Container that staggers `StaggerChild`ren as the group scrolls into view. */
export function StaggerGroup({
  children,
  className,
  amount = 0.2,
  gap = 0.12,
}: StaggerGroupProps) {
  const reduced = usePrefersReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={stagger(gap)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerChild({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  );
}

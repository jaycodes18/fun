import { useRef, useCallback } from "react";
import { useIsTouch, usePrefersReducedMotion } from "./useMediaQuery";

/**
 * Magnetic hover: the element eases slightly toward the cursor while hovered,
 * then springs back. No-ops on touch devices / reduced-motion.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35) {
  const ref = useRef<T>(null);
  const touch = useIsTouch();
  const reduced = usePrefersReducedMotion();
  const enabled = !touch && !reduced;

  const onMouseMove = useCallback(
    (e: React.MouseEvent<T>) => {
      if (!enabled || !ref.current) return;
      const el = ref.current;
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      el.style.transform = `translate(${relX * strength}px, ${relY * strength}px)`;
    },
    [enabled, strength],
  );

  const onMouseLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0px, 0px)";
  }, []);

  return { ref, handlers: enabled ? { onMouseMove, onMouseLeave } : {} };
}

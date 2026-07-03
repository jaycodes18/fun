import { useEffect, useState } from "react";

/** Subscribe to a CSS media query. SSR-safe (returns `false` until mounted). */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

/** Coarse pointer (touch) — used to disable the custom cursor / magnetic effects. */
export const useIsTouch = () => useMediaQuery("(pointer: coarse)");

export const useIsMobile = () => useMediaQuery("(max-width: 768px)");

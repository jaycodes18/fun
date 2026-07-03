import { Suspense, lazy } from "react";
import HeroVideo from "./HeroVideo";
import {
  useIsMobile,
  usePrefersReducedMotion,
} from "../../hooks/useMediaQuery";

const Scene3D = lazy(() => import("../Scene3D"));

interface Props {
  webgl: boolean;
}

/**
 * Layers the hero backdrop:
 *   1. Higgsfield cinematic video (softly blurred/dimmed as ambient depth).
 *   2. The interactive 3D network canvas on top (desktop, motion-on, WebGL).
 * On mobile / reduced-motion / no-WebGL we show just the video (or poster),
 * which is a fully premium, lightweight fallback.
 */
export default function HeroBackground({ webgl }: Props) {
  const reduced = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const showCanvas = webgl && !reduced && !isMobile;

  return (
    <div className="absolute inset-0">
      {/* Video/poster base — blurred slightly so the crisp network reads as focus */}
      <div
        className={showCanvas ? "absolute inset-0 blur-[2px]" : "absolute inset-0"}
      >
        <HeroVideo />
      </div>

      {/* Interactive constellation overlay */}
      {showCanvas && (
        <Suspense fallback={null}>
          <div
            className="absolute inset-0 mix-blend-screen"
            style={{ opacity: 0.92 }}
          >
            <Scene3D quality="high" />
          </div>
        </Suspense>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { site } from "../../lib/config";
import { useIsMobile, usePrefersReducedMotion } from "../../hooks/useMediaQuery";

/**
 * Cinematic Higgsfield-generated hero video (2K on desktop, 720p on mobile).
 * - Reduced motion → shows the poster still only, never plays.
 * - Load/decode error → falls back to the static poster image.
 * The dark overlays keep headline + CTA text readable over the footage.
 */
export default function HeroVideo() {
  const reduced = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { heroVideoDesktop, heroVideoMobile, heroPoster } = site.media;

  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduced) return;
    const play = v.play();
    if (play && typeof play.catch === "function") {
      play.catch(() => {
        /* autoplay blocked — poster still shows, no error */
      });
    }
  }, [reduced]);

  const showStatic = reduced || failed;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {showStatic ? (
        <img
          src={heroPoster}
          alt=""
          aria-hidden
          className="h-full w-full scale-105 object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          className="h-full w-full scale-105 object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={heroPoster}
          aria-hidden
          onError={() => setFailed(true)}
        >
          <source src={isMobile ? heroVideoMobile : heroVideoDesktop} type="video/mp4" />
        </video>
      )}

      {/* Legibility + mood overlays */}
      <div className="absolute inset-0 bg-base/45" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(115% 85% at 50% 8%, rgba(7,11,20,0) 30%, rgba(7,11,20,0.55) 78%, #070B14 100%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-base to-transparent" />
    </div>
  );
}

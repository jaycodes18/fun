import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { cities, type City } from "../lib/content";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { easePremium } from "../lib/motion";

/**
 * Stylized Texas silhouette used as the canvas for the chapter network.
 * Not a precise map — a clean, on-brand shape that reads as Texas at a glance.
 */
const TEXAS_PATH =
  "M32 8 L55 8 L55 20 L62 20 L66 25 L72 23 L78 29 L86 30 L88 34 L84 41 L83 50 L79 56 L73 61 L70 70 L63 80 L58 92 L52 82 L44 73 L36 65 L27 57 L16 49 L6 40 L14 38 L24 40 L32 40 Z";

// Edges that light up between chapters (indices into `cities`).
const edges: [number, number][] = [
  [0, 1],
  [1, 2],
  [1, 3],
  [3, 2],
  [0, 2],
];

const VB = 100;

export default function TexasNetwork() {
  const [activeId, setActiveId] = useState<string>(cities[0].id);
  const reduced = usePrefersReducedMotion();
  const active = cities.find((c) => c.id === activeId) ?? cities[0];

  return (
    <section id="where" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="container-max section-pad">
        <SectionHeading
          eyebrow="Where We Are"
          title="Growing across Texas"
          intro="We're based in the Dallas–Fort Worth area and expanding statewide. Founding chapters are coming to Houston, Austin, San Antonio, and beyond — and we're looking for students to lead them."
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.35fr_1fr]">
          {/* Map */}
          <Reveal amount={0.15}>
            <div className="relative rounded-xl2 border border-glass-border bg-glass p-4 backdrop-blur-md sm:p-8">
              <div
                className="pointer-events-none absolute inset-0 rounded-xl2"
                style={{
                  background:
                    "radial-gradient(70% 60% at 55% 45%, rgba(31,95,209,0.14), transparent 70%)",
                }}
              />
              <svg
                viewBox={`0 0 ${VB} ${VB}`}
                className="relative mx-auto block w-full max-w-xl"
                role="img"
                aria-label="Stylized map of Texas showing STEMinate chapter cities"
              >
                <defs>
                  <linearGradient id="txFill" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#12203c" />
                    <stop offset="100%" stopColor="#0b1220" />
                  </linearGradient>
                  <linearGradient id="txStroke" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#4D8DFF" />
                    <stop offset="100%" stopColor="#FF4D4D" />
                  </linearGradient>
                </defs>

                <path
                  d={TEXAS_PATH}
                  fill="url(#txFill)"
                  stroke="url(#txStroke)"
                  strokeWidth="0.6"
                  strokeLinejoin="round"
                  opacity="0.95"
                />

                {/* Connection lines */}
                <g stroke="url(#txStroke)" strokeWidth="0.5" opacity="0.55">
                  {edges.map(([a, b], i) => (
                    <line
                      key={i}
                      x1={cities[a].x * VB}
                      y1={cities[a].y * VB}
                      x2={cities[b].x * VB}
                      y2={cities[b].y * VB}
                      className={reduced ? undefined : "data-line"}
                    />
                  ))}
                </g>

                {/* City pins */}
                {cities.map((c) => {
                  const cx = c.x * VB;
                  const cy = c.y * VB;
                  const isActive = c.id === activeId;
                  const color = c.status === "active" ? "#4D8DFF" : "#FF4D4D";
                  return (
                    <g
                      key={c.id}
                      transform={`translate(${cx} ${cy})`}
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveId(c.id)}
                      onClick={() => setActiveId(c.id)}
                    >
                      {!reduced && (
                        <circle r="2" fill={color} opacity="0.35">
                          <animate
                            attributeName="r"
                            values="2;5;2"
                            dur="2.6s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.4;0;0.4"
                            dur="2.6s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}
                      <circle
                        r={isActive ? 2.4 : 1.7}
                        fill={color}
                        style={{
                          filter: `drop-shadow(0 0 3px ${color})`,
                          transition: "r 0.4s cubic-bezier(0.22,1,0.36,1)",
                        }}
                      />
                      {/* Larger invisible hit area for touch */}
                      <circle r="6" fill="transparent" />
                    </g>
                  );
                })}
              </svg>

              {/* Legend */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary-glow shadow-glow" />
                  Active
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent-glow shadow-glow-red" />
                  Launching
                </span>
              </div>
            </div>
          </Reveal>

          {/* Active city detail + chapter list */}
          <div>
            <Reveal>
              <motion.div
                key={active.id}
                initial={reduced ? undefined : { opacity: 0, y: 12 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easePremium }}
                className="glass-card p-7"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl2 border border-glass-border ${
                      active.status === "active"
                        ? "bg-primary/10 text-primary-glow"
                        : "bg-accent/10 text-accent-glow"
                    }`}
                  >
                    <MapPin className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-ink">
                      {active.name}
                    </h3>
                    <StatusTag status={active.status} />
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {active.blurb}
                </p>
              </motion.div>
            </Reveal>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {cities.map((c) => (
                <button
                  key={c.id}
                  onMouseEnter={() => setActiveId(c.id)}
                  onClick={() => setActiveId(c.id)}
                  aria-pressed={c.id === activeId}
                  className={`flex items-center justify-between rounded-xl2 border px-4 py-3 text-left text-sm transition-all duration-300 ${
                    c.id === activeId
                      ? "border-primary-glow/40 bg-white/[0.05] text-ink"
                      : "border-glass-border bg-glass text-ink-muted hover:text-ink"
                  }`}
                >
                  <span className="font-medium">{c.short}</span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      c.status === "active"
                        ? "bg-primary-glow"
                        : "bg-accent-glow"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatusTag({ status }: { status: City["status"] }) {
  const active = status === "active";
  return (
    <span
      className={`mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider ${
        active ? "text-primary-glow" : "text-accent-glow"
      }`}
    >
      {active ? "Active" : "Launching"}
    </span>
  );
}

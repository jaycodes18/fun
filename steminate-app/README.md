# STEMinate Texas — premium 3D landing site

A dark, cinematic, animated single‑page site for **STEMinate Texas**, the Texas
chapter of a global, student‑led STEM nonprofit running **free hackathons,
workshops, and build nights for high schoolers**.

The concept is **“The Network”** — Texas as a living constellation of city
chapters. The hero pairs a **Higgsfield‑generated, 2K‑upscaled cinematic video**
with a **live, interactive `three.js` particle/network scene** layered on top, so
the backdrop literally illustrates the mission: connecting students across the
state.

> **We’re new — and the copy is honest about it.** There are **no fabricated
> stats, testimonials, past events, or member counts** anywhere on the site.
> Everything uses *launching / upcoming / founding / building* language.

---

## Tech stack

- **Vite + React 18 + TypeScript** — fast SPA, ideal for heavy client‑side 3D
- **Tailwind CSS** — styling + design tokens (`tailwind.config.js`)
- **three.js + @react-three/fiber + @react-three/drei** — the hero 3D scene
- **@react-three/postprocessing** — bloom / glow
- **GSAP + ScrollTrigger** & **Lenis** — smooth momentum scroll, scroll sync
- **framer-motion** — section reveals & micro‑interactions
- **lucide-react** — icons
- **react-helmet-async** — SEO / Open Graph / Twitter meta

---

## Getting started

```bash
npm install
npm run dev        # start the dev server (http://localhost:5173)
npm run build      # type-check + production build to /dist
npm run preview    # serve the production build locally
npm run lint       # oxlint
```

Node 18+ recommended.

---

## ✅ Before launch — swap these placeholders

**All external links live in one file:** [`src/lib/config.ts`](./src/lib/config.ts).
Anything still wrapped in `[BRACKETS]` is rendered with a subtle dashed style on
the page so it’s obvious what’s unfilled.

| Placeholder             | What it is                                    |
| ----------------------- | --------------------------------------------- |
| `[PARENT_ORG_NAME]`     | The global nonprofit you’re a chapter of      |
| `[PARENT_ORG_URL]`      | Its website                                   |
| `[APPLICATION_FORM_URL]`| “Apply to join” / “Join the team” form        |
| `[INTEREST_FORM_URL]`   | “Just want updates?” interest form            |
| `[CONTACT_EMAIL]`       | Team inbox (used for Partner + Footer mailto) |
| `[INSTAGRAM_URL]`       | Instagram profile                             |
| `[LINKTREE_URL]`        | Linktree / links page                         |

```ts
// src/lib/config.ts
export const site = {
  parentOrgName: "Your Parent Org",
  applicationFormUrl: "https://forms.gle/...",
  contactEmail: "team@steminatetexas.org",
  // ...
};
```

### Logo & favicon

Drop your files in `/public` and they’re wired up automatically:

- `public/logo.svg` — shown in the nav + footer
- `public/favicon.svg` — browser tab icon (referenced from `index.html`)
- `public/og-image.svg` — social share image (Open Graph / Twitter)

Prefer PNG? Add e.g. `public/logo.png`, then update the `src` in
`src/components/Nav.tsx` / `Footer.tsx` and the `<link rel="icon">` in
`index.html`.

### Hero video (Higgsfield)

The hero footage lives in `public/media/` and is referenced from
`src/lib/config.ts → site.media`:

- `hero-network.mp4` — **2K (2560×1440)** desktop clip
- `hero-network-mobile.mp4` — **720p** lightweight mobile clip
- `hero-poster.jpg` — still frame; shown before load, on mobile, and as the
  reduced‑motion / decode‑error fallback

To regenerate or replace it, produce a dark, abstract “glowing network /
constellation” loop and export the three files above (a poster can be pulled
with `ffmpeg -ss 1.2 -i hero-network.mp4 -frames:v 1 hero-poster.jpg`).

---

## Project structure

```
src/
  components/
    Nav.tsx  Hero.tsx  About.tsx  WhatWeDo.tsx
    TexasNetwork.tsx  Join.tsx  Partner.tsx  Footer.tsx  Seo.tsx
    Scene3D.tsx                 # lazy-loaded R3F canvas (code-split)
    hero/                       # HeroBackground, HeroVideo
    three/                      # constellation data, NetworkLines, Nodes, Particles
    ui/                         # Button, Reveal, CustomCursor, SectionHeading, ...
  hooks/                        # useSmoothScroll (Lenis+GSAP), useMagnetic, useMediaQuery
  lib/                          # config (placeholders), content (copy/data), motion, webgl
```

---

## Performance & accessibility

- **`prefers-reduced-motion`** — smooth scroll and all 3D/scroll animation are
  disabled; the hero shows a static poster instead of the video/canvas
  (`MotionConfig reducedMotion="user"` + explicit guards).
- **Mobile** — the interactive WebGL canvas is swapped for the lighter video;
  particle counts are reduced and DPR adapts via drei’s `PerformanceMonitor`.
- **Never blocks content** — the headline + CTAs render immediately; the 3D
  scene is `React.lazy` + `Suspense` and loads behind the content.
- **Graceful WebGL fallback** — if WebGL is unavailable, the cinematic video (or
  poster) carries the hero; every core action still works.
- **A11y** — the decorative 3D/video layer is `aria-hidden`; semantic HTML,
  keyboard‑navigable controls, visible focus rings, and readable contrast.
- **SEO** — title/description/OG/Twitter tags are in both `index.html` (for
  crawlers) and `react-helmet-async`.

---

## Deploy to Vercel

Zero‑config: import the repo, set the **root/project directory to
`steminate-app`**, and deploy. `vercel.json` adds SPA rewrites + long‑cache
headers for `/media` and `/assets`. Because the base meta tags live in
`index.html`, link previews render without extra prerendering.

```bash
# or from the CLI, inside steminate-app/
npx vercel
```

---

Built by students. Launching across Texas.

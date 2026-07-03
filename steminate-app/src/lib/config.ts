/**
 * SITE CONFIG — swap these placeholder values before launch.
 * Every externally-facing link / handle lives here so you only edit one file.
 *
 *   [PARENT_ORG_NAME]      → the global nonprofit you are a chapter of
 *   [PARENT_ORG_URL]       → its website
 *   [APPLICATION_FORM_URL] → the "Apply to join" form
 *   [INTEREST_FORM_URL]    → the "just want updates" form
 *   [CONTACT_EMAIL]        → team inbox
 *   [INSTAGRAM_URL]        → Instagram profile
 *   [LINKTREE_URL]         → Linktree / links page
 *
 * Anything still wrapped in [BRACKETS] is a placeholder and is rendered with a
 * subtle "placeholder" style in the UI so it is obvious what still needs wiring.
 */
export const site = {
  name: "STEMinate Texas",
  parentOrgName: "[PARENT_ORG_NAME]",
  parentOrgUrl: "[PARENT_ORG_URL]",

  applicationFormUrl: "[APPLICATION_FORM_URL]",
  interestFormUrl: "[INTEREST_FORM_URL]",

  contactEmail: "[CONTACT_EMAIL]",
  instagramUrl: "[INSTAGRAM_URL]",
  linktreeUrl: "[LINKTREE_URL]",

  /**
   * Hero background video generated + upscaled to 2K with Higgsfield (in /public/media).
   * `desktop` is the ultra-res 2560×1440 clip; `mobile` is a lighter 720p source;
   * `poster` is a still frame used before the video loads and as a static fallback.
   */
  media: {
    heroVideoDesktop: "/media/hero-network.mp4",
    heroVideoMobile: "/media/hero-network-mobile.mp4",
    heroPoster: "/media/hero-poster.jpg",
  },
} as const;

/** True when a value is still an unfilled placeholder like "[FOO]". */
export const isPlaceholder = (v: string) => /^\[.*\]$/.test(v.trim());

/**
 * Build a safe href for a config value. Returns "#" for unfilled placeholders so
 * links never point somewhere broken before launch.
 */
export const hrefOr = (v: string, prefix = "") =>
  isPlaceholder(v) ? "#" : `${prefix}${v}`;

export const mailto = (email: string, subject?: string) =>
  isPlaceholder(email)
    ? "#"
    : `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

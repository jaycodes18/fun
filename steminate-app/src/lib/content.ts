import {
  Users,
  Sparkles,
  Globe2,
  GraduationCap,
  Wrench,
  Trophy,
  type LucideIcon,
} from "lucide-react";

export type CityStatus = "active" | "launching";

export interface City {
  id: string;
  name: string;
  short: string;
  status: CityStatus;
  /** Normalized position (0-1) inside the stylized Texas map viewBox. */
  x: number;
  y: number;
  blurb: string;
}

/**
 * Chapter cities. Only DFW is "active"; the rest are honestly "launching".
 * Positions are tuned to the stylized Texas path in TexasNetwork.tsx.
 */
export const cities: City[] = [
  {
    id: "dfw",
    name: "Dallas–Fort Worth",
    short: "DFW",
    status: "active",
    x: 0.6,
    y: 0.34,
    blurb: "Our home base, where STEMinate Texas is getting off the ground.",
  },
  {
    id: "austin",
    name: "Austin",
    short: "Austin",
    status: "launching",
    x: 0.58,
    y: 0.62,
    blurb: "A founding chapter is coming — and we need students to lead it.",
  },
  {
    id: "houston",
    name: "Houston",
    short: "Houston",
    status: "launching",
    x: 0.76,
    y: 0.68,
    blurb: "Launching soon. Big city, big potential, room for a City Lead.",
  },
  {
    id: "sanantonio",
    name: "San Antonio",
    short: "San Antonio",
    status: "launching",
    x: 0.5,
    y: 0.72,
    blurb: "On the map next — help us bring free STEM events here.",
  },
];

export interface ValueCard {
  title: string;
  body: string;
  icon: LucideIcon;
}

export const values: ValueCard[] = [
  {
    title: "Free & open to all",
    body: "No fees, no prerequisites, no expensive gear. Every event is built for total beginners.",
    icon: Sparkles,
  },
  {
    title: "Run by high schoolers",
    body: "Students design and lead everything — because the best people to build for students are students.",
    icon: Users,
  },
  {
    title: "Part of a global nonprofit",
    body: "We're a Texas chapter of a worldwide student-led movement, plugged into a wider network.",
    icon: Globe2,
  },
];

export interface DoCard {
  title: string;
  body: string;
  icon: LucideIcon;
}

export const whatWeDo: DoCard[] = [
  {
    title: "Hackathons",
    body: "Beginner-friendly build competitions where students ship a real project in a day.",
    icon: Trophy,
  },
  {
    title: "Workshops",
    body: "Free, hands-on sessions on coding, hardware, and design, built for total beginners.",
    icon: GraduationCap,
  },
  {
    title: "Build nights",
    body: "Casual sessions where students make something together — from bottle rockets to web apps.",
    icon: Wrench,
  },
  {
    title: "Community",
    body: "A network of Texas students who help each other learn, build, and grow.",
    icon: Users,
  },
];

export interface Role {
  label: string;
  highlight?: boolean;
  note?: string;
}

export const roles: Role[] = [
  { label: "Marketing" },
  { label: "Social Media" },
  { label: "Events" },
  { label: "Outreach" },
  { label: "Hackathons" },
  { label: "WiSTEM" },
  {
    label: "City Lead",
    highlight: true,
    note: "found and run your own city's chapter",
  },
];

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "What We Do", href: "#what-we-do" },
  { label: "Where We Are", href: "#where" },
  { label: "Join", href: "#join" },
  { label: "Partner", href: "#partner" },
];

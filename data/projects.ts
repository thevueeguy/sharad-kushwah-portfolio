/**
 * Projects live here, not in Sanity, so they can be edited in the repo.
 * `made` comes from each repository's commit history.
 */

export type SideProject = {
  name: string;
  made: string;
  note: string;
  href: string;
  demo?: string;
};

export type PortfolioVersion = {
  id: "v1" | "v2" | "v3";
  name: string;
  started: string;
  note: string;
  stack: string[];
  href: string;
};

export const sideProjects: SideProject[] = [
  {
    name: "Joyzai Tree Visualizer",
    made: "43 minutes, one Sunday",
    note: "Hand it any JSON and watch it grow into an interactive, animated tree. An Angular hobby build: four commits, 43 minutes from the first to the last.",
    href: "https://github.com/thevueeguy/joyzai-tree-visualizer",
    demo: "https://joyzai-tree-visualizer.vercel.app/",
  },
  {
    name: "Swipe Shop",
    made: "One night, 9 pm to 3 am",
    note: "Swipe right to buy. One React codebase, shipped to web, iOS and Android with Capacitor, between a Saturday-night first commit and a 3 am README fix.",
    href: "https://github.com/thevueeguy/swipe-shop",
  },
  {
    name: "Ridersspot",
    made: "Three and a half weeks",
    note: "Bike rentals with real accounts: Spring Boot, MongoDB and JWT behind a React client. Riders book and cancel; admins run the fleet. The serious one, at sixteen commits.",
    href: "https://github.com/thevueeguy/Ridersspot-spring",
  },
];

/** Every version of this site is still online, and each one links to the others. */
export const portfolios: PortfolioVersion[] = [
  {
    id: "v1",
    name: "Portfolio v1",
    started: "Nov 2022",
    note: "The first one. A dark page that turns one section at a time: orbiting rings around the photo, a typewriter intro, and a 3D Earth beside the contact form. Fed by Sanity CMS.",
    stack: ["Next.js 14", "Sanity", "Framer Motion", "three.js"],
    href: "https://sharad-kushwah-01.vercel.app/",
  },
  {
    id: "v2",
    name: "Portfolio v2",
    started: "Sep 2026",
    note: "The data-first rewrite. Every number cites the résumé line it comes from, stats count up as you scroll, and a smoky shader drifts behind it all.",
    stack: ["Next.js 16", "Tailwind CSS 4", "Motion", "visx"],
    href: "https://sharad-kushwah-02.vercel.app/",
  },
  {
    id: "v3",
    name: "Portfolio v3",
    started: "Dec 2026",
    note: "Three worlds, sky, sketchbook and fireworks, with 3D scenes you can play with and music composed in code.",
    stack: ["Next.js 16", "three.js", "Web Audio"],
    href: "https://sharad-kushwah-03.vercel.app/",
  },
];

/** This site. Its card shows the haiku below instead of a link to itself. */
export const CURRENT_PORTFOLIO: PortfolioVersion["id"] = "v1";

/** 5-7-5, left where this site's own link would be. */
export const hereHaiku = ["Rings around one face", "the Earth still turns at contact", "you are standing here"];

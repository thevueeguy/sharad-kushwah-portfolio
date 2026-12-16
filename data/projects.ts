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
    name: "Tekken Arena",
    made: "Saturday night to Sunday lunch",
    note: "A ranking ladder for three friends who play Tekken 8. Its Elo counts the character too, so a win with a weak pick pays more. Cricket was a second game by lunch, and some commits are just match results.",
    href: "https://tekken-arena.vercel.app/",
  },
  {
    name: "Poker Royale",
    made: "A Sunday, then a Tuesday",
    note: "Texas Hold’em against bots that weigh their odds by Monte Carlo, with a dealer who talks and takes voice commands. Two phones can pair by QR code and play with no server. Not one audio file, and 48 tests.",
    href: "https://sharad-kushwah-poker.vercel.app/",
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

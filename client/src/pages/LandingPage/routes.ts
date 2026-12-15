export const LINKEDIN_URL = "https://www.linkedin.com/in/jesus-antonio-valadez-flores/";
export const DEMO_URL = "https://jesusvala.github.io/resumegame/";

/** Single source of truth for the pill nav, landing tiles, breadcrumb and command bar. */
export const PAGES = [
  { path: "/", cmd: "home", label: "pond", blurb: "Start here" },
  { path: "/about", cmd: "about", label: "about", blurb: "Who I am and what I use" },
  { path: "/experience", cmd: "experience", label: "experience", blurb: "Four roles, 2020 to today" },
  { path: "/education", cmd: "education", label: "education", blurb: "Systems Engineering, ITESO" },
  { path: "/hobbies", cmd: "hobbies", label: "hobbies", blurb: "Taekwondo, games, gadgets" },
  { path: "/work", cmd: "work", label: "work", blurb: "Projects and live demos" },
  { path: "/contactme", cmd: "contact", label: "contact", blurb: "Say hello" },
] as const;

/** Side projects shown on /work; `demo` ones are the built sites in public/demos, shown at /demo/:id. */
export const PROJECTS = [
  {
    id: "game-resume",
    name: "Game Resume",
    hue: 150,
    external: DEMO_URL,
    blurb: "My resume as a playable game.",
  },
  {
    id: "experiment-1",
    image: "/projects/experiment-1.jpg",
    name: "Merchali · Ring",
    hue: 35,
    blurb: "Interactive ring configurator experiment, built with React.",
  },
  {
    id: "experiment-2",
    image: "/projects/experiment-2.jpg",
    name: "Merchali · 3D Hero",
    hue: 200,
    blurb: "A 3D product hero with Three.js: colourways, hotspots, engraving.",
  },
  {
    id: "cv",
    image: "/projects/cv.jpg",
    name: "Valeria · CV",
    hue: 260,
    blurb: "A psychologist's personal CV site, built with React.",
  },
] as const;

/** Maps a pathname to the nav value that should look active ('' when unknown). */
export function activeValueFor(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  if (clean === "/aboutme") return "/about";
  if (clean.startsWith("/demo/")) return "/work";
  return PAGES.some((p) => p.path === clean) ? clean : "";
}

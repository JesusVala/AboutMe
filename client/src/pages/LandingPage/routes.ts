import {
  Briefcase01Icon,
  GameController01Icon,
  GraduationScrollIcon,
  Linkedin01Icon,
  Mail01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";

export const LINKEDIN_URL = "https://www.linkedin.com/in/jesus-antonio-valadez-flores/";

/** Single source of truth for tabs, explorer menu and command line. */
export const PAGES = [
  { path: "/", cmd: "about", file: "README.md", label: "about", icon: UserIcon },
  { path: "/experience", cmd: "experience", file: "experience.js", label: "experience", icon: Briefcase01Icon },
  { path: "/education", cmd: "education", file: "education.sql", label: "education", icon: GraduationScrollIcon },
  { path: "/hobbies", cmd: "hobbies", file: "hobbies.css", label: "hobbies", icon: GameController01Icon },
  { path: "/contactme", cmd: "contact", file: "contact.log", label: "contact.me", icon: Mail01Icon },
] as const;

/** Maps a pathname to the menu value that should look active ('' when unknown). */
export function activeValueFor(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  if (clean === "/" || clean === "/aboutme") return "/";
  return PAGES.some((p) => p.path === clean) ? clean : "";
}

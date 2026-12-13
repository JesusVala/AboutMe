import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";
const listeners = new Set<() => void>();
let current: Theme = localStorage.getItem("theme") === "light" ? "light" : "dark"; // dark is the default

const apply = () => {
  document.body.classList.toggle("light", current === "light");
  document.documentElement.style.colorScheme = current; // scrollbars and native controls
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", current === "light" ? "#f6f7f9" : "#0b0e14");
};
apply();

export const setTheme = (t: Theme) => {
  current = t;
  localStorage.setItem("theme", t);
  apply();
  listeners.forEach((l) => l());
};
export const toggleTheme = () => setTheme(current === "dark" ? "light" : "dark");

export const useTheme = () =>
  useSyncExternalStore((cb) => (listeners.add(cb), () => listeners.delete(cb)), () => current);

import type Lenis from "lenis";

let instance: Lenis | null = null;

export function registerLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function goTo(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (instance) {
    instance.scrollTo(target, { offset: -64, duration: 1.15 });
    return;
  }
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function scrollTop() {
  if (instance) {
    instance.scrollTo(0, { duration: 1.1 });
    return;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

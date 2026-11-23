export const SECTION_IDS = ["about", "menu", "gallery", "features", "reservation", "contacts"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

/** Smoothly scroll to a page section and keep the address bar in sync. */
export function scrollToSection(id: SectionId | "top") {
  if (typeof window === "undefined") return;
  if (id === "top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", window.location.pathname);
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
}

/** Page offset where a section should land: its top minus its CSS scroll-margin-top (fixed header). */
export function sectionScrollTarget(el: HTMLElement): number {
  const margin = Number.parseFloat(window.getComputedStyle(el).scrollMarginTop) || 0;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const top = el.getBoundingClientRect().top + window.scrollY - margin;
  return Math.min(Math.max(0, Math.round(top)), maxScroll);
}

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

let cancelActive: (() => void) | null = null;

/**
 * Frame-by-frame smooth scroll to a section. Unlike native `behavior: "smooth"`,
 * this does not depend on browser/OS settings that can turn smooth scrolling into a jump.
 * The CSS `scroll-behavior: smooth` on <html> is switched off while it runs so the two don't fight.
 */
export function animateScrollToSection(id: SectionId) {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;

  cancelActive?.();

  const root = document.documentElement;
  const prevBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";

  const start = window.scrollY;
  const distance = Math.abs(sectionScrollTarget(el) - start);
  const duration = Math.min(1400, Math.max(700, distance * 0.6));
  let startTime: number | null = null;
  let frame = 0;

  const stopEvents = ["wheel", "touchstart", "keydown", "mousedown"] as const;
  const cleanup = () => {
    window.cancelAnimationFrame(frame);
    stopEvents.forEach((ev) => window.removeEventListener(ev, cleanup));
    root.style.scrollBehavior = prevBehavior;
    if (cancelActive === cleanup) cancelActive = null;
  };
  // If the visitor scrolls on their own mid-animation, let them take over.
  stopEvents.forEach((ev) => window.addEventListener(ev, cleanup, { passive: true }));
  cancelActive = cleanup;

  const step = (now: number) => {
    if (startTime === null) startTime = now;
    const progress = Math.min(1, (now - startTime) / duration);
    // Recompute the target each frame in case images above finish loading and shift the layout.
    const target = sectionScrollTarget(el);
    window.scrollTo(0, start + (target - start) * easeInOutCubic(progress));
    if (progress < 1) {
      frame = window.requestAnimationFrame(step);
    } else {
      window.scrollTo(0, target);
      cleanup();
    }
  };
  frame = window.requestAnimationFrame(step);
  window.history.replaceState(null, "", `#${id}`);
}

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

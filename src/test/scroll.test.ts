import { afterEach, describe, expect, it, vi } from "vitest";

import { animateScrollToSection, scrollToSection, sectionScrollTarget } from "@/lib/scroll";

function mountSection(top: number, marginTop: string) {
  const el = document.createElement("section");
  el.id = "about";
  el.style.scrollMarginTop = marginTop;
  el.getBoundingClientRect = () => ({ top }) as DOMRect;
  document.body.appendChild(el);
  Object.defineProperty(document.documentElement, "scrollHeight", { configurable: true, value: 5000 });
  return el;
}

afterEach(() => {
  document.body.innerHTML = "";
  vi.restoreAllMocks();
});

describe("scroll cue", () => {
  it("lands at the section top minus its scroll margin, so the fixed header doesn't cover the heading", () => {
    const el = mountSection(900, "72px");
    expect(sectionScrollTarget(el)).toBe(828);
  });

  it("moves through intermediate positions instead of jumping, and ends on the target", () => {
    mountSection(900, "72px");
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      frames.push(cb);
      return frames.length;
    });
    const positions: number[] = [];
    vi.spyOn(window, "scrollTo").mockImplementation(((_x: number, y: number) => {
      positions.push(y);
    }) as typeof window.scrollTo);

    animateScrollToSection("about");
    for (let t = 0; frames.length > 0 && t <= 2000; t += 16) frames.shift()?.(t);

    expect(positions.length).toBeGreaterThan(20);
    expect(positions.some((y) => y > 100 && y < 700)).toBe(true);
    expect(positions.at(-1)).toBe(828);
  });
});

describe("every section link", () => {
  it("scrolls back to the top gradually too", () => {
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      frames.push(cb);
      return frames.length;
    });
    Object.defineProperty(window, "scrollY", { configurable: true, value: 2000 });
    const positions: number[] = [];
    vi.spyOn(window, "scrollTo").mockImplementation(((_x: number, y: number) => {
      positions.push(y);
    }) as typeof window.scrollTo);

    scrollToSection("top");
    for (let t = 0; frames.length > 0 && t <= 2000; t += 16) frames.shift()?.(t);
    Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });

    expect(positions.some((y) => y > 300 && y < 1700)).toBe(true);
    expect(positions.at(-1)).toBe(0);
  });
});

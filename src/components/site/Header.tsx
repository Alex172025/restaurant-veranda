import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SECTION_IDS, scrollToSection, type SectionId } from "@/lib/scroll";
import { cn } from "@/lib/utils";

import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

const NAV: SectionId[] = ["about", "menu", "gallery", "features", "contacts"];

function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: SectionId | "top") => {
    if (open) {
      setOpen(false);
      // wait for the scroll lock to release before scrolling
      window.setTimeout(() => scrollToSection(id), 60);
    } else {
      scrollToSection(id);
    }
  };

  const solid = scrolled;
  const tone = solid ? "dark" : "light";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-500",
          solid
            ? "border-b border-border/70 bg-background/90 py-3 shadow-soft backdrop-blur-md"
            : "border-b border-transparent py-5",
        )}
      >
        <div className="container-site flex items-center justify-between gap-6">
          <a
            href="#top"
            aria-label={t.nav.home}
            onClick={(e) => {
              e.preventDefault();
              go("top");
            }}
            className="shrink-0"
          >
            <Logo tone={tone} />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {NAV.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(id);
                    }}
                    aria-current={active === id ? "true" : undefined}
                    className={cn(
                      "group relative py-2 text-[0.8rem] font-medium tracking-[0.08em] transition-colors duration-300",
                      solid ? "text-foreground/80 hover:text-foreground" : "text-espresso-foreground/85 hover:text-espresso-foreground",
                      active === id && (solid ? "text-foreground" : "text-espresso-foreground"),
                    )}
                  >
                    {t.nav[id]}
                    <span
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-terracotta transition-transform duration-500 group-hover:scale-x-100",
                        active === id && "scale-x-100",
                      )}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher tone={tone} />
            <Button
              variant="hero"
              size="pill"
              className="hidden md:inline-flex"
              onClick={() => go("reservation")}
            >
              {t.nav.book}
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={cn(
                "inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors lg:hidden",
                solid
                  ? "border-border text-foreground hover:border-terracotta hover:text-terracotta"
                  : "border-espresso-foreground/40 text-espresso-foreground hover:bg-espresso-foreground/10",
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.openMenu}
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-50 flex flex-col bg-espresso text-espresso-foreground transition-all duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="container-site flex items-center justify-between py-5">
          <Logo tone="light" />
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.nav.closeMenu}
            tabIndex={open ? 0 : -1}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-espresso-foreground/30 transition-colors hover:bg-espresso-foreground/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav aria-label="Mobile" className="container-site flex min-h-0 flex-1 flex-col overflow-y-auto py-4">
          <ul className="my-auto space-y-2 sm:space-y-3">
            {(["about", "menu", "gallery", "features", "reservation", "contacts"] as SectionId[]).map(
              (id, i) => (
                <li
                  key={id}
                  className={cn(
                    "transition-all duration-700",
                    open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                  )}
                  style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                >
                  <a
                    href={`#${id}`}
                    tabIndex={open ? 0 : -1}
                    onClick={(e) => {
                      e.preventDefault();
                      go(id);
                    }}
                    className="group flex h-12 w-fit max-w-full items-center rounded-[8px] border border-transparent inset-ring-[1.5px] inset-ring-espresso-foreground/70 px-5 font-display text-4xl transition-colors hover:text-terracotta sm:h-16 sm:px-6 sm:text-5xl"
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="container-site flex flex-wrap items-center justify-between gap-4 border-t border-espresso-foreground/15 py-6">
          <LanguageSwitcher tone="light" />
          <Button variant="hero" size="pill" tabIndex={open ? 0 : -1} onClick={() => go("reservation")}>
            {t.nav.book}
          </Button>
        </div>
      </div>
    </>
  );
}

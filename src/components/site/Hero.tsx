import { ArrowDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { images } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { animateScrollToSection, scrollToSection } from "@/lib/scroll";

export function Hero() {
  const { t } = useLanguage();
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] overflow-hidden bg-espresso">
      <img
        src={images.heroInterior}
        alt=""
        fetchPriority="high"
        className="animate-hero-zoom absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="bg-hero-overlay absolute inset-0 -z-10" />

      <div className="container-site flex flex-1 flex-col justify-end pb-14 pt-36 md:pb-20">
        <div className="max-w-3xl">
          <p className="eyebrow ornament animate-fade-up text-espresso-foreground/90 [animation-delay:150ms]">
            {t.hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="animate-fade-up mt-6 font-display text-[3.2rem] font-medium leading-[0.95] text-espresso-foreground [animation-delay:300ms] sm:text-7xl lg:text-[6.5rem]"
          >
            {t.hero.titleLine1}
            <br />
            <em className="font-normal italic text-sand">{t.hero.titleLine2}</em>
          </h1>
          <p className="animate-fade-up mt-7 max-w-xl text-base leading-relaxed text-espresso-foreground/85 [animation-delay:450ms] md:text-lg">
            {t.hero.description}
          </p>
          <div className="animate-fade-up mt-10 flex flex-col gap-3 [animation-delay:600ms] sm:flex-row sm:gap-4">
            <Button variant="hero" size="xl" onClick={() => scrollToSection("reservation")}>
              {t.hero.cta}
            </Button>
            <Button variant="heroOutline" size="xl" onClick={() => scrollToSection("menu")}>
              {t.hero.secondary}
            </Button>
          </div>
        </div>

        <div className="animate-fade-up mt-16 flex flex-wrap items-end justify-between gap-8 border-t border-espresso-foreground/20 pt-8 [animation-delay:800ms]">
          <dl className="flex flex-wrap gap-x-12 gap-y-6">
            {t.hero.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl text-espresso-foreground md:text-5xl">{s.value}</dd>
                <dd className="mt-1 text-xs uppercase tracking-[0.2em] text-espresso-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            onClick={() => animateScrollToSection("about")}
            className="group hidden cursor-pointer items-center gap-3 text-espresso-foreground/80 transition-colors duration-300 hover:text-espresso-foreground md:inline-flex"
          >
            <span className="eyebrow">{t.hero.scroll}</span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso-foreground/40 transition-colors duration-300 group-hover:border-espresso-foreground/80 group-hover:bg-espresso-foreground/10">
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

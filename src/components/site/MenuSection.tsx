import { ChefHat } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { dishes, type MenuCategory } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Filter = "all" | MenuCategory;
const FILTERS: Filter[] = ["all", "starters", "mains", "desserts"];

export function MenuSection() {
  const { t, l, language } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? dishes : dishes.filter((d) => d.category === filter);
  const priceFormat = new Intl.NumberFormat(language === "uk" ? "uk-UA" : "en-US");

  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-muted py-24 md:py-36">
      <div className="container-site">
        <SectionHeading id="menu-title" eyebrow={t.menu.eyebrow} title={t.menu.title} description={t.menu.description} />

        <Reveal className="mt-12 flex justify-center">
          <div role="group" aria-label={t.menu.eyebrow} className="flex flex-wrap justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "cursor-pointer rounded-full border px-5 py-2.5 text-[0.78rem] font-medium tracking-[0.06em] transition-all duration-300",
                  filter === f
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground/75 hover:border-terracotta hover:text-terracotta",
                )}
              >
                {t.menu.categories[f]}
              </button>
            ))}
          </div>
        </Reveal>

        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((dish, i) => (
            <Reveal as="li" key={dish.id} delay={(i % 3) * 100}>
              <article className="group flex h-full flex-col">
                <div className="relative overflow-hidden rounded-xl bg-sand shadow-soft transition-shadow duration-500 group-hover:shadow-lift">
                  <img
                    src={dish.image}
                    alt={l(dish.name)}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                  />
                  {dish.chefsChoice && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-terracotta backdrop-blur">
                      <ChefHat className="h-3.5 w-3.5" />
                      {t.menu.chefsChoice}
                    </span>
                  )}
                </div>
                <div className="mt-6 flex items-baseline gap-3">
                  <h3 className="font-display text-2xl font-medium leading-tight transition-colors duration-300 group-hover:text-terracotta">
                    {l(dish.name)}
                  </h3>
                  <span className="mb-1.5 flex-1 border-b border-dotted border-caramel/60" aria-hidden />
                  <p className="shrink-0 font-display text-2xl text-terracotta">
                    {priceFormat.format(dish.price)}
                    <span className="ml-1 text-sm font-sans text-muted-foreground">{t.menu.currency}</span>
                  </p>
                </div>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{l(dish.description)}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-caramel">
                  {dish.weight} {t.menu.weightUnit}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16 flex flex-col items-center gap-6 border-t border-border pt-10 text-center">
          <p className="max-w-xl text-sm text-muted-foreground">{t.menu.note}</p>
          <Button variant="elegant" size="xl" onClick={() => scrollToSection("reservation")}>
            {t.menu.cta}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

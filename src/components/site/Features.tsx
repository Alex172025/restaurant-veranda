import { Leaf, Flame, ChefHat, Wine } from "lucide-react";

import { images } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ICONS = [Leaf, Flame, ChefHat, Wine];

export function Features() {
  const { t } = useLanguage();
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="relative isolate overflow-hidden bg-espresso py-24 text-espresso-foreground md:py-36"
    >
      <img
        src={images.heroInterior}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.08]"
      />
      <div className="container-site">
        <SectionHeading id="features-title" tone="dark" eyebrow={t.features.eyebrow} title={t.features.title} />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-espresso-foreground/10 sm:grid-cols-2 lg:grid-cols-4">
          {t.features.items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length] ?? Leaf;
            return (
              <Reveal as="li" key={item.title} delay={i * 100} className="h-full">
                <div className="group flex h-full flex-col bg-espresso p-8 transition-colors duration-500 hover:bg-espresso-foreground/5 md:p-10">
                  <div className="flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-terracotta/60 text-terracotta transition-all duration-500 group-hover:bg-terracotta group-hover:text-accent-foreground">
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </span>
                    <span className="font-display text-3xl text-espresso-foreground/25">0{i + 1}</span>
                  </div>
                  <h3 className="mt-10 font-display text-2xl font-medium md:text-[1.7rem]">{item.title}</h3>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-espresso-muted">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

import { images } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";

import { Reveal } from "./Reveal";

const FOUNDED = 2014;

export function About() {
  const { t } = useLanguage();
  const years = new Date().getFullYear() - FOUNDED;

  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-36">
      <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative lg:col-span-5">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-t-full bg-sand md:-left-6 md:-top-6" aria-hidden />
          <div className="relative overflow-hidden rounded-t-full shadow-lift">
            <img
              src={images.aboutChef}
              alt={t.about.chefRole}
              loading="lazy"
              className="aspect-[3/4] w-full object-cover transition-transform duration-[1.6s] hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-8 -right-2 flex h-36 w-36 flex-col items-center justify-center rounded-full bg-terracotta text-center text-accent-foreground shadow-lift md:-right-8 md:h-40 md:w-40">
            <span className="font-display text-5xl leading-none md:text-6xl">{years}</span>
            <span className="mt-1 max-w-[7rem] text-[0.6rem] font-semibold uppercase leading-snug tracking-[0.2em]">
              {t.about.badge}
            </span>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow ornament">{t.about.eyebrow}</p>
            <h2
              id="about-title"
              className="mt-5 font-display text-4xl font-medium leading-[1.05] text-balance md:text-5xl lg:text-6xl"
            >
              {t.about.title}
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-8 font-display text-2xl italic leading-snug text-primary md:text-[1.7rem]">
              {t.about.lead}
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-8 grid gap-6 text-base leading-relaxed text-muted-foreground md:grid-cols-2">
            <p>{t.about.paragraph1}</p>
            <p>{t.about.paragraph2}</p>
          </Reveal>
          <Reveal delay={280}>
            <figure className="mt-12 border-l-2 border-terracotta pl-6">
              <blockquote className="font-display text-xl text-foreground md:text-2xl">{t.about.quote}</blockquote>
              <figcaption className="mt-3 text-sm">
                <span className="font-semibold text-foreground">{t.about.chefName}</span>
                <span className="text-muted-foreground"> — {t.about.chefRole}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

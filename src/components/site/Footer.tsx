import { ArrowUp } from "lucide-react";

import { contact } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { scrollToSection, type SectionId } from "@/lib/scroll";

import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";

const NAV: SectionId[] = ["about", "menu", "gallery", "features", "reservation", "contacts"];

export function Footer() {
  const { t, l } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-espresso-foreground">
      <div className="container-site grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-espresso-muted">{t.footer.tagline}</p>
        </div>

        <nav aria-label={t.footer.navigation} className="lg:col-span-3">
          <p className="eyebrow text-terracotta">{t.footer.navigation}</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm lg:grid-cols-1">
            {NAV.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(id);
                  }}
                  className="text-espresso-foreground/80 transition-colors hover:text-terracotta"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="eyebrow text-terracotta">{t.footer.contacts}</p>
          <ul className="mt-5 space-y-3 text-sm text-espresso-foreground/80">
            <li>{l(contact.address)}</li>
            <li>
              <a href={contact.phoneHref} className="transition-colors hover:text-terracotta">
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="break-all transition-colors hover:text-terracotta">
                {contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="eyebrow text-terracotta">{t.footer.social}</p>
          <ul className="mt-5 flex gap-3">
            {contact.social.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso-foreground/25 transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:bg-terracotta"
                >
                  <SocialIcon id={s.id} className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-espresso-foreground/10">
        <div className="container-site flex flex-col gap-4 py-6 text-xs text-espresso-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} VERANDA. {t.footer.rights} {t.footer.demo}
          </p>
          <button
            type="button"
            onClick={() => scrollToSection("top")}
            className="inline-flex cursor-pointer items-center gap-2 self-start uppercase tracking-[0.2em] transition-colors hover:text-espresso-foreground sm:self-auto"
          >
            {t.footer.toTop}
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

import { useLanguage } from "@/i18n/LanguageProvider";
import { LANGUAGES, type Language } from "@/i18n/translations";
import { cn } from "@/lib/utils";

const LABELS: Record<Language, string> = { uk: "UA", en: "EN" };

export function LanguageSwitcher({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn(
        "inline-flex items-center rounded-full border p-1 text-[0.68rem] font-semibold tracking-[0.18em] transition-colors",
        tone === "light" ? "border-espresso-foreground/40" : "border-border",
        className,
      )}
    >
      {LANGUAGES.map((lang) => {
        const active = lang === language;
        return (
          <button
            key={lang}
            type="button"
            lang={lang}
            aria-pressed={active}
            onClick={() => setLanguage(lang)}
            className={cn(
              "h-7 min-w-10 cursor-pointer rounded-full px-3 transition-all duration-300",
              active
                ? "bg-terracotta text-accent-foreground shadow-soft"
                : tone === "light"
                  ? "text-espresso-foreground/80 hover:text-espresso-foreground"
                  : "text-muted-foreground hover:text-foreground",
            )}
          >
            {LABELS[lang]}
          </button>
        );
      })}
    </div>
  );
}

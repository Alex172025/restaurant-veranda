import { cn } from "@/lib/utils";

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span
        className={cn(
          "font-display text-2xl font-semibold tracking-[0.28em] md:text-[1.7rem]",
          tone === "light" ? "text-espresso-foreground" : "text-foreground",
        )}
      >
        VERANDA
      </span>
      <span
        className={cn(
          "mt-1 text-[0.55rem] font-semibold uppercase tracking-[0.5em]",
          tone === "light" ? "text-espresso-muted" : "text-muted-foreground",
        )}
      >
        Vinnytsia · 2014
      </span>
    </span>
  );
}

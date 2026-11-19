import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { gallery } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const SHAPE_CLASSES = {
  wide: "col-span-2 row-span-1",
  tall: "col-span-1 row-span-2",
  square: "col-span-1 row-span-1",
} as const;

export function Gallery() {
  const { t, l } = useLanguage();
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const total = gallery.length;

  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + total) % total)),
    [total],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = index !== null ? gallery[index] : null;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="py-24 md:py-36">
      <div className="container-site">
        <SectionHeading
          id="gallery-title"
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          description={t.gallery.description}
        />

        <ul className="mt-14 grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4 md:gap-4 lg:auto-rows-[230px]">
          {gallery.map((img, i) => (
            <Reveal as="li" key={img.id} delay={(i % 4) * 80} className={SHAPE_CLASSES[img.shape]}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${t.gallery.open}: ${l(img.alt)}`}
                className="group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-xl bg-sand"
              >
                <img
                  src={img.src}
                  alt={l(img.alt)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
                />
                <span className="bg-card-overlay absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-4 bottom-4 flex translate-y-3 items-end justify-between gap-3 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="font-display text-lg leading-tight text-espresso-foreground md:text-xl">
                    {l(img.alt)}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-espresso-foreground/90 text-espresso">
                    <Expand className="h-4 w-4" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <DialogPrimitive.Root open={open} onOpenChange={(o) => !o && setIndex(null)}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-overlay/95 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
          <DialogPrimitive.Content
            aria-describedby={undefined}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 md:p-10"
          >
            {current && (
              <>
                <DialogPrimitive.Title className="sr-only">{l(current.alt)}</DialogPrimitive.Title>
                <div className="absolute right-4 top-4 flex items-center gap-4 md:right-8 md:top-8">
                  <span className="eyebrow text-espresso-muted" aria-live="polite">
                    {(index ?? 0) + 1} {t.gallery.counter} {total}
                  </span>
                  <DialogPrimitive.Close
                    aria-label={t.gallery.close}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-espresso-foreground/30 text-espresso-foreground transition-colors hover:bg-espresso-foreground hover:text-espresso"
                  >
                    <X className="h-5 w-5" />
                  </DialogPrimitive.Close>
                </div>

                <figure className="flex max-h-full w-full max-w-6xl flex-col items-center">
                  <img
                    key={current.id}
                    src={current.src}
                    alt={l(current.alt)}
                    className="animate-in fade-in-0 max-h-[78vh] w-auto max-w-full rounded-lg object-contain shadow-lift duration-500"
                  />
                  <figcaption className="mt-5 text-center font-display text-xl text-espresso-foreground md:text-2xl">
                    {l(current.alt)}
                  </figcaption>
                </figure>

                {(
                  [
                    { delta: -1, label: t.gallery.previous, Icon: ChevronLeft, pos: "left-3 md:left-8" },
                    { delta: 1, label: t.gallery.next, Icon: ChevronRight, pos: "right-3 md:right-8" },
                  ] as const
                ).map(({ delta, label, Icon, pos }) => (
                  <button
                    key={delta}
                    type="button"
                    onClick={() => step(delta)}
                    aria-label={label}
                    className={cn(
                      "absolute top-1/2 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-espresso-foreground/30 bg-overlay/40 text-espresso-foreground backdrop-blur transition-all hover:bg-terracotta hover:border-terracotta md:h-14 md:w-14",
                      pos,
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </button>
                ))}
              </>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </section>
  );
}

import { ArrowUpRight, Car, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { buttonVariants } from "@/components/ui/button";
import { contact, openingHours } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Contacts() {
  const { t, l } = useLanguage();
  return (
    <section id="contacts" aria-labelledby="contacts-title" className="py-24 md:py-36">
      <div className="container-site">
        <SectionHeading id="contacts-title" eyebrow={t.contacts.eyebrow} title={t.contacts.title} />

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-8 lg:col-span-5">
            <Item icon={<MapPin />} label={t.contacts.address}>
              <p>{l(contact.address)}</p>
              <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <Car className="h-4 w-4" /> {t.contacts.parking}
              </p>
            </Item>
            <Item icon={<Phone />} label={t.contacts.phone}>
              <a href={contact.phoneHref} className="transition-colors hover:text-terracotta">
                {contact.phoneDisplay}
              </a>
            </Item>
            <Item icon={<Mail />} label={t.contacts.email}>
              <a href={`mailto:${contact.email}`} className="break-all transition-colors hover:text-terracotta">
                {contact.email}
              </a>
            </Item>
            <Item icon={<Clock />} label={t.contacts.hours}>
              <dl className="space-y-1.5">
                {openingHours.map((row) => (
                  <div key={row.days.en} className="flex justify-between gap-6">
                    <dt className="text-muted-foreground">{l(row.days)}</dt>
                    <dd className="tabular-nums">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </Item>
            <a
              href={contact.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "elegant", size: "xl" }))}
            >
              {t.contacts.route}
              <ArrowUpRight />
            </a>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-7">
            <div className="relative h-[360px] overflow-hidden rounded-2xl border border-border bg-sand shadow-soft md:h-full md:min-h-[480px]">
              <iframe
                title={t.contacts.mapTitle}
                src={contact.mapEmbedUrl}
                loading="lazy"
                className="map-warm absolute inset-0 h-full w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Item({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-5">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sand text-terracotta [&_svg]:h-5 [&_svg]:w-5">
        {icon}
      </span>
      <div className="flex-1 pt-0.5">
        <p className="eyebrow text-caramel">{label}</p>
        <div className="mt-2 text-base text-foreground md:text-lg">{children}</div>
      </div>
    </div>
  );
}

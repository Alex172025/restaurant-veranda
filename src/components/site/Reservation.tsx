import { CalendarDays, Check, ChevronDown, Clock, Phone, Smartphone, Users } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { contact, openingHours, timeSlots } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Dictionary, Language } from "@/i18n/translations";
import {
  MAX_GUESTS,
  MIN_GUESTS,
  maxDateIso,
  normalizeName,
  normalizePhone,
  todayIso,
  validateReservation,
  type ReservationErrors,
  type ReservationField,
  type ReservationInput,
} from "@/lib/reservation";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

const EMPTY: Required<ReservationInput> = { name: "", phone: "", date: "", time: "", guests: "", comment: "" };
const FIELD_ORDER: ReservationField[] = ["name", "phone", "date", "time", "guests", "comment"];

export function guestsLabel(n: number, language: Language, t: Dictionary) {
  const f = t.reservation.fields;
  if (language === "en") return `${n} ${n === 1 ? f.guestOne : f.guestFew}`;
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} ${f.guestOne}`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${f.guestFew}`;
  return `${n} ${f.guestsOption}`;
}

export function Reservation() {
  const { t, l, language } = useLanguage();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<typeof EMPTY | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();

  const update = (field: ReservationField, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (attempted) setErrors(validateReservation(next, timeSlots).errors);
    else if (errors[field]) setErrors(({ [field]: _, ...rest }) => rest);
  };

  /** Check name/phone as soon as the guest leaves the field, and tidy the value when it's valid. */
  const onBlurField = (field: "name" | "phone") => {
    const raw = values[field];
    if (!raw.trim()) return;
    const tidy = field === "name" ? normalizeName(raw) : normalizePhone(raw);
    const next = tidy && tidy !== raw ? { ...values, [field]: tidy } : values;
    if (next !== values) setValues(next);
    const fieldError = validateReservation(next, timeSlots).errors[field];
    setErrors((prev) => {
      const { [field]: _, ...rest } = prev;
      return fieldError ? { ...rest, [field]: fieldError } : rest;
    });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    const result = validateReservation(values, timeSlots);
    setErrors(result.errors);
    if (!result.success) {
      const first = FIELD_ORDER.find((f) => result.errors[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSubmitting(true);
    // Demo only: no real booking system is connected yet.
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    setSubmitted({ ...values, ...result.data });
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setAttempted(false);
    setSubmitted(null);
  };

  const f = t.reservation.fields;
  const errorText = (field: ReservationField) => {
    const code = errors[field];
    return code ? t.reservation.errors[code] : undefined;
  };
  const hasErrors = Object.keys(errors).length > 0;

  const dateFormatter = new Intl.DateTimeFormat(language === "uk" ? "uk-UA" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <section id="reservation" aria-labelledby="reservation-title" className="relative bg-sand py-24 md:py-36">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow ornament">{t.reservation.eyebrow}</p>
          <h2
            id="reservation-title"
            className="mt-5 font-display text-4xl font-medium leading-[1.05] text-balance md:text-5xl lg:text-6xl"
          >
            {t.reservation.title}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">{t.reservation.description}</p>

          <div className="mt-10 space-y-8 border-t border-caramel/40 pt-8">
            <div>
              <p className="eyebrow text-caramel">{t.reservation.hoursTitle}</p>
              <dl className="mt-4 space-y-2">
                {openingHours.map((row) => (
                  <div key={row.hours + row.days.en} className="flex justify-between gap-4 text-sm md:text-base">
                    <dt className="text-muted-foreground">{l(row.days)}</dt>
                    <dd className="font-medium tabular-nums">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <p className="eyebrow text-caramel">{t.reservation.phoneTitle}</p>
              <a
                href={contact.phoneHref}
                className="mt-3 inline-flex items-center gap-3 font-display text-3xl transition-colors hover:text-terracotta"
              >
                <Phone className="h-5 w-5 text-terracotta" />
                {contact.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-7">
          <div className="rounded-2xl bg-card p-6 shadow-lift sm:p-10">
            {submitted ? (
              <div role="status" aria-live="polite" className="animate-in fade-in-0 zoom-in-95 py-6 text-center duration-500">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-terracotta text-accent-foreground">
                  <Check className="h-8 w-8" />
                </span>
                <h3 className="mt-6 font-display text-3xl md:text-4xl">{t.reservation.success.title}</h3>
                <p className="mx-auto mt-4 max-w-md text-muted-foreground">{t.reservation.success.text}</p>
                <div className="mx-auto mt-8 max-w-sm rounded-xl bg-muted p-5 text-left">
                  <p className="eyebrow text-caramel">{t.reservation.success.summary}</p>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    <li className="font-semibold">{submitted.name}</li>
                    <li className="flex items-center gap-2.5 tabular-nums">
                      <Smartphone className="h-4 w-4 text-terracotta" />
                      {submitted.phone}
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CalendarDays className="h-4 w-4 text-terracotta" />
                      {dateFormatter.format(new Date(`${submitted.date}T12:00:00`))}
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-terracotta" />
                      {submitted.time}
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Users className="h-4 w-4 text-terracotta" />
                      {guestsLabel(Number(submitted.guests), language, t)}
                    </li>
                  </ul>
                </div>
                <Button variant="quiet" size="pill" className="mt-8" onClick={reset}>
                  {t.reservation.success.again}
                </Button>
              </div>
            ) : (
              <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                <Field id={`${uid}-name`} label={f.name} required error={errorText("name")} className="sm:col-span-2">
                  <input
                    id={`${uid}-name`}
                    name="name"
                    autoComplete="name"
                    value={values.name}
                    maxLength={80}
                    onChange={(e) => update("name", e.target.value)}
                    onBlur={() => onBlurField("name")}
                    placeholder={f.namePlaceholder}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? `${uid}-name-error` : undefined}
                    className="field-control"
                  />
                </Field>

                <Field id={`${uid}-phone`} label={f.phone} required error={errorText("phone")} className="sm:col-span-2">
                  <input
                    id={`${uid}-phone`}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.phone}
                    maxLength={24}
                    onChange={(e) => update("phone", e.target.value)}
                    onBlur={() => onBlurField("phone")}
                    placeholder={f.phonePlaceholder}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
                    className="field-control"
                  />
                </Field>

                <Field id={`${uid}-date`} label={f.date} required error={errorText("date")}>
                  <input
                    id={`${uid}-date`}
                    name="date"
                    type="date"
                    lang={language}
                    min={todayIso()}
                    max={maxDateIso()}
                    value={values.date}
                    onChange={(e) => update("date", e.target.value)}
                    aria-invalid={!!errors.date}
                    aria-describedby={errors.date ? `${uid}-date-error` : undefined}
                    className="field-control"
                  />
                </Field>

                <Field id={`${uid}-time`} label={f.time} required error={errorText("time")}>
                  <SelectShell>
                    <select
                      id={`${uid}-time`}
                      name="time"
                      value={values.time}
                      onChange={(e) => update("time", e.target.value)}
                      aria-invalid={!!errors.time}
                      aria-describedby={errors.time ? `${uid}-time-error` : undefined}
                      className={cn("field-control cursor-pointer appearance-none pr-10", !values.time && "text-muted-foreground")}
                    >
                      <option value="">{f.timePlaceholder}</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </SelectShell>
                </Field>

                <Field id={`${uid}-guests`} label={f.guests} required error={errorText("guests")} className="sm:col-span-2">
                  <SelectShell>
                    <select
                      id={`${uid}-guests`}
                      name="guests"
                      value={values.guests}
                      onChange={(e) => update("guests", e.target.value)}
                      aria-invalid={!!errors.guests}
                      aria-describedby={errors.guests ? `${uid}-guests-error` : undefined}
                      className={cn("field-control cursor-pointer appearance-none pr-10", !values.guests && "text-muted-foreground")}
                    >
                      <option value="">{f.guestsPlaceholder}</option>
                      {Array.from({ length: MAX_GUESTS - MIN_GUESTS + 1 }, (_, i) => i + MIN_GUESTS).map((n) => (
                        <option key={n} value={String(n)}>
                          {guestsLabel(n, language, t)}
                        </option>
                      ))}
                    </select>
                  </SelectShell>
                </Field>

                <Field
                  id={`${uid}-comment`}
                  label={f.comment}
                  hint={f.optional}
                  error={errorText("comment")}
                  className="sm:col-span-2"
                >
                  <textarea
                    id={`${uid}-comment`}
                    name="comment"
                    rows={3}
                    maxLength={600}
                    value={values.comment}
                    onChange={(e) => update("comment", e.target.value)}
                    placeholder={f.commentPlaceholder}
                    aria-invalid={!!errors.comment}
                    aria-describedby={errors.comment ? `${uid}-comment-error` : undefined}
                    className="field-control h-auto resize-none py-3.5"
                  />
                </Field>

                <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <p
                    className={cn("text-sm", attempted && hasErrors ? "text-destructive" : "text-muted-foreground")}
                    aria-live="polite"
                  >
                    {attempted && hasErrors ? (
                      t.reservation.formError
                    ) : (
                      <>
                        <span className="text-terracotta">*</span> {t.reservation.required}
                      </>
                    )}
                  </p>
                  <Button type="submit" variant="hero" size="xl" disabled={submitting}>
                    {submitting ? t.reservation.submitting : t.reservation.submit}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SelectShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean | undefined;
  hint?: string | undefined;
  error?: string | undefined;
  className?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline gap-1.5 text-sm font-medium text-foreground">
        {label}
        {required && (
          <span className="text-terracotta" aria-hidden>
            *
          </span>
        )}
        {hint && <span className="text-xs font-normal text-muted-foreground">({hint})</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

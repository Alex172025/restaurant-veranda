import { z } from "zod";

import type { Dictionary } from "@/i18n/translations";

export type ReservationErrorCode = keyof Dictionary["reservation"]["errors"];

export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;
export const MAX_DAYS_AHEAD = 90;

/** Ukrainian (no Ы, Э, Ъ, Ё) and Latin letters. */
const LETTER = "A-Za-zА-ЩЬЮЯҐЄІЇа-щьюяґєії";
/** Words of letters joined by single spaces, hyphens or apostrophes (', ’, ʼ). */
const NAME_PATTERN = new RegExp(`^[${LETTER}]+(?:(?: |-|['’ʼ]| - )[${LETTER}]+)*$`);
const PHONE_ALLOWED = /^\+?[\d\s()-]+$/;

/** Collapse repeated spaces so "Олена   Коваль" is accepted and stored tidily. */
export function normalizeName(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

export function isValidName(value: string) {
  return NAME_PATTERN.test(normalizeName(value));
}

/**
 * Returns the phone in international format (+380671234567), or null when the
 * number is not a valid Ukrainian or international number.
 * Accepts +380XXXXXXXXX, 380XXXXXXXXX, 0XXXXXXXXX, 00<country>… and +<country>…,
 * with optional spaces, brackets and hyphens.
 */
export function normalizePhone(value: string): string | null {
  const raw = value.trim();
  if (!raw || !PHONE_ALLOWED.test(raw)) return null;
  const opens = (raw.match(/\(/g) ?? []).length;
  const closes = (raw.match(/\)/g) ?? []).length;
  if (opens !== closes || opens > 1) return null;
  let digits = raw.replace(/\D/g, "");
  let international = raw.startsWith("+");
  if (!international && digits.startsWith("00")) {
    digits = digits.slice(2);
    international = true;
  }
  if (!international && digits.startsWith("380")) international = true;
  if (!international) {
    // Ukrainian national format: 0 + operator/area code + number, 10 digits.
    return /^0[3-9]\d{8}$/.test(digits) ? `+38${digits}` : null;
  }
  if (digits.startsWith("380")) {
    return /^380[3-9]\d{8}$/.test(digits) ? `+${digits}` : null;
  }
  // Other countries: E.164, country code can't start with 0, 8–15 digits in total.
  return /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : null;
}

function toIsoDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function todayIso(now: Date = new Date()) {
  return toIsoDate(now);
}

export function maxDateIso(now: Date = new Date()) {
  const d = new Date(now);
  d.setDate(d.getDate() + MAX_DAYS_AHEAD);
  return toIsoDate(d);
}

/**
 * Validation rules for the reservation form. Messages are error codes,
 * translated in the UI via `t.reservation.errors[code]`.
 */
export function createReservationSchema(timeSlots: string[], now: Date = new Date()) {
  const today = todayIso(now);
  const latest = maxDateIso(now);

  return z.object({
    name: z
      .string()
      .trim()
      .min(1, "nameRequired")
      .min(2, "nameTooShort")
      .max(80, "nameTooLong")
      .refine(isValidName, "nameInvalid"),
    phone: z
      .string()
      .trim()
      .min(1, "phoneRequired")
      .refine((v) => PHONE_ALLOWED.test(v), "phoneChars")
      .refine((v) => !PHONE_ALLOWED.test(v) || normalizePhone(v) !== null, "phoneInvalid"),
    date: z
      .string()
      .min(1, "dateRequired")
      .refine((v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)), "dateInvalid")
      .refine((v) => v >= today, "datePast")
      .refine((v) => v <= latest, "dateTooFar"),
    time: z
      .string()
      .min(1, "timeRequired")
      .refine((v) => timeSlots.includes(v), "timeInvalid"),
    guests: z
      .string()
      .min(1, "guestsRequired")
      .refine((v) => {
        const n = Number(v);
        return Number.isInteger(n) && n >= MIN_GUESTS && n <= MAX_GUESTS;
      }, "guestsInvalid"),
    comment: z.string().trim().max(500, "commentTooLong").optional().default(""),
  });
}

export type ReservationInput = z.input<ReturnType<typeof createReservationSchema>>;
export type ReservationField = keyof ReservationInput;
export type ReservationErrors = Partial<Record<ReservationField, ReservationErrorCode>>;

export function validateReservation(
  input: ReservationInput,
  timeSlots: string[],
  now: Date = new Date(),
):
  | { success: true; errors: ReservationErrors; data: { name: string; phone: string } }
  | { success: false; errors: ReservationErrors } {
  const result = createReservationSchema(timeSlots, now).safeParse(input);
  if (result.success) {
    return {
      success: true,
      errors: {},
      data: { name: normalizeName(input.name), phone: normalizePhone(input.phone) ?? input.phone },
    };
  }
  const errors: ReservationErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as ReservationField;
    if (!errors[field]) errors[field] = issue.message as ReservationErrorCode;
  }
  return { success: false, errors };
}

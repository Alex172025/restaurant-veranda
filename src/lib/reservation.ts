import { z } from "zod";

import type { Dictionary } from "@/i18n/translations";

export type ReservationErrorCode = keyof Dictionary["reservation"]["errors"];

export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;
export const MAX_DAYS_AHEAD = 90;

const PHONE_ALLOWED = /^\+?[\d\s()-]+$/;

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
      .max(80, "nameTooLong"),
    phone: z
      .string()
      .trim()
      .min(1, "phoneRequired")
      .refine((v) => PHONE_ALLOWED.test(v), "phoneInvalid")
      .refine((v) => {
        const digits = v.replace(/\D/g, "").length;
        return digits >= 10 && digits <= 13;
      }, "phoneInvalid"),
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
): { success: true; errors: ReservationErrors } | { success: false; errors: ReservationErrors } {
  const result = createReservationSchema(timeSlots, now).safeParse(input);
  if (result.success) return { success: true, errors: {} };
  const errors: ReservationErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as ReservationField;
    if (!errors[field]) errors[field] = issue.message as ReservationErrorCode;
  }
  return { success: false, errors };
}

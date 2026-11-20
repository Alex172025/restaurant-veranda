import { describe, expect, it } from "vitest";

import { timeSlots } from "@/data/site";
import { normalizePhone, validateReservation } from "@/lib/reservation";

const NOW = new Date("2026-11-20T10:00:00");
const valid = {
  name: "Олена Коваль",
  phone: "+380 67 123 45 67",
  date: "2026-11-25",
  time: "19:00",
  guests: "4",
  comment: "",
};

describe("reservation form rules", () => {
  it("accepts a fully filled request", () => {
    expect(validateReservation(valid, timeSlots, NOW).success).toBe(true);
  });

  it("requires name, phone, date, time and guests", () => {
    const { errors } = validateReservation(
      { name: "", phone: "", date: "", time: "", guests: "", comment: "" },
      timeSlots,
      NOW,
    );
    expect(errors).toEqual({
      name: "nameRequired",
      phone: "phoneRequired",
      date: "dateRequired",
      time: "timeRequired",
      guests: "guestsRequired",
    });
  });

  it("rejects a phone number with too few digits or letters", () => {
    expect(validateReservation({ ...valid, phone: "12345" }, timeSlots, NOW).errors.phone).toBe("phoneInvalid");
    expect(validateReservation({ ...valid, phone: "+38067abc4567" }, timeSlots, NOW).errors.phone).toBe("phoneChars");
  });

  it("rejects a date in the past", () => {
    expect(validateReservation({ ...valid, date: "2026-11-19" }, timeSlots, NOW).errors.date).toBe("datePast");
  });

  it("allows booking for today", () => {
    expect(validateReservation({ ...valid, date: "2026-11-20" }, timeSlots, NOW).success).toBe(true);
  });

  it("allows from 1 to 10 guests only", () => {
    expect(validateReservation({ ...valid, guests: "1" }, timeSlots, NOW).success).toBe(true);
    expect(validateReservation({ ...valid, guests: "10" }, timeSlots, NOW).success).toBe(true);
    expect(validateReservation({ ...valid, guests: "11" }, timeSlots, NOW).errors.guests).toBe("guestsInvalid");
    expect(validateReservation({ ...valid, guests: "0" }, timeSlots, NOW).errors.guests).toBe("guestsInvalid");
  });
});

describe("name rules", () => {
  const nameError = (name: string) => validateReservation({ ...valid, name }, timeSlots, NOW).errors.name;

  it("accepts Ukrainian and Latin names with spaces, hyphens and apostrophes", () => {
    for (const name of ["Олена Коваль", "Anna-Maria", "Ольга Д'Арк", "Мар’яна", "Сопʼян", "Їжак Ґудзь", "O'Neil", "Іо"]) {
      expect(nameError(name)).toBeUndefined();
    }
  });

  it("rejects digits and special characters", () => {
    for (const name of ["Олена2", "Anna@", "Іван!", "Ivan_Petrov", "<b>Ann</b>", "--", "Олена -"]) {
      expect(nameError(name)).toBe("nameInvalid");
    }
  });

  it("requires at least 2 characters", () => {
    expect(nameError("А")).toBe("nameTooShort");
  });
});

describe("phone rules", () => {
  const phoneError = (phone: string) => validateReservation({ ...valid, phone }, timeSlots, NOW).errors.phone;

  it("normalizes Ukrainian numbers in +380 and 0 formats", () => {
    expect(normalizePhone("+380671234567")).toBe("+380671234567");
    expect(normalizePhone("0671234567")).toBe("+380671234567");
    expect(normalizePhone("+38 (067) 123-45-67")).toBe("+380671234567");
    expect(normalizePhone("067 123 45 67")).toBe("+380671234567");
  });

  it("accepts international numbers with a country code", () => {
    expect(normalizePhone("+48 512 345 678")).toBe("+48512345678");
    expect(normalizePhone("+1 (212) 555-0123")).toBe("+12125550123");
    expect(normalizePhone("0049 30 1234567")).toBe("+49301234567");
  });

  it("rejects Ukrainian numbers with the wrong number of digits", () => {
    expect(phoneError("+38067123456")).toBe("phoneInvalid");
    expect(phoneError("+3806712345678")).toBe("phoneInvalid");
    expect(phoneError("067123456")).toBe("phoneInvalid");
    expect(phoneError("1234567890")).toBe("phoneInvalid");
  });

  it("rejects letters and other symbols", () => {
    expect(phoneError("+38067abc4567")).toBe("phoneChars");
    expect(phoneError("067#1234567")).toBe("phoneChars");
    expect(phoneError("067+1234567")).toBe("phoneChars");
  });

  it("returns the normalized phone on success", () => {
    const result = validateReservation({ ...valid, phone: "067 123 45 67" }, timeSlots, NOW);
    expect(result.success && result.data.phone).toBe("+380671234567");
  });
});

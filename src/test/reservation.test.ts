import { describe, expect, it } from "vitest";

import { timeSlots } from "@/data/site";
import { validateReservation } from "@/lib/reservation";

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
    expect(validateReservation({ ...valid, phone: "+38067abc4567" }, timeSlots, NOW).errors.phone).toBe("phoneInvalid");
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

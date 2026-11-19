import { describe, expect, it } from "vitest";

import { translations } from "@/i18n/translations";
import { dishes, gallery, openingHours } from "@/data/site";

function leaves(obj: unknown, prefix = ""): Record<string, unknown> {
  if (obj && typeof obj === "object") {
    return Object.entries(obj as Record<string, unknown>).reduce<Record<string, unknown>>(
      (acc, [k, v]) => ({ ...acc, ...leaves(v, prefix ? `${prefix}.${k}` : k) }),
      {},
    );
  }
  return { [prefix]: obj };
}

describe("bilingual content", () => {
  it("has every Ukrainian text translated to English", () => {
    const uk = leaves(translations.uk);
    const en = leaves(translations.en);
    expect(Object.keys(en).sort()).toEqual(Object.keys(uk).sort());
    for (const [key, value] of Object.entries(en)) {
      expect(String(value).trim(), key).not.toBe("");
    }
  });

  it("has both languages for every dish, photo caption and opening-hours row", () => {
    const localized = [
      ...dishes.flatMap((d) => [d.name, d.description]),
      ...gallery.map((g) => g.alt),
      ...openingHours.map((h) => h.days),
    ];
    for (const item of localized) {
      expect(item.uk.trim()).not.toBe("");
      expect(item.en.trim()).not.toBe("");
    }
  });
});

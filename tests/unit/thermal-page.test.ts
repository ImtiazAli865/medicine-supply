import { describe, expect, it } from "vitest";
import { THERMAL_ROOM_MM, thermalPageHeightMm, thermalPageRule } from "@/lib/invoices/thermal";

const PX_PER_MM = 96 / 25.4;

describe("the page of a thermal receipt", () => {
  it("is written with no margin, first with an automatic height and then with the measured one", () => {
    expect(thermalPageRule(80, null)).toBe("@page { size: 80mm auto; margin: 0; }");
    expect(thermalPageRule(58, 143)).toBe("@page { size: 58mm 143mm; margin: 0; }");
  });

  it("is as tall as the receipt rounded up to whole millimetres, plus a little room", () => {
    // 100 mm of receipt is 377.95 px: rounded up it is 100 mm, so the page is 100 mm + the room.
    expect(thermalPageHeightMm(100 * PX_PER_MM)).toBe(100 + THERMAL_ROOM_MM);
    // Anything over a whole millimetre goes up to the next one, so a rounding step can never push a line onto a second page.
    expect(thermalPageHeightMm(100 * PX_PER_MM + 0.2)).toBe(101 + THERMAL_ROOM_MM);
    expect(thermalPageHeightMm(PX_PER_MM * 2400)).toBe(2400 + THERMAL_ROOM_MM);
  });

  it("is never zero or negative, even for an empty or broken measurement", () => {
    for (const px of [0, -5, Number.NaN]) expect(thermalPageHeightMm(px)).toBe(1 + THERMAL_ROOM_MM);
  });
});

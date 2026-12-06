// The page of a thermal (roll paper) receipt. Chromium ignores `size: 80mm auto` (a width followed by `auto` is not valid
// CSS) and falls back to a fixed page, so a long receipt would print on two pages. The page therefore also gets the receipt's
// own height once it is measured: one page, exactly as long as the receipt.

const PX_PER_MM = 96 / 25.4;

/** Millimetres left below the receipt, so a rounding step can never push the last line onto a second page. */
export const THERMAL_ROOM_MM = 3;

/** The `@page` rule: no margin (the receipt has its own side padding); `height` is null until it is measured. */
export function thermalPageRule(widthMm: number, heightMm: number | null): string {
  return `@page { size: ${widthMm}mm ${heightMm === null ? "auto" : `${heightMm}mm`}; margin: 0; }`;
}

/** The page height in whole millimetres for a receipt of this height in CSS pixels (always rounded up, never below 1 mm). */
export function thermalPageHeightMm(contentPx: number): number {
  const mm = Number.isFinite(contentPx) ? Math.ceil(contentPx / PX_PER_MM - 1e-6) : 0;
  return Math.max(mm, 1) + THERMAL_ROOM_MM;
}

import { randomUUID } from "node:crypto";
import type { Page } from "@playwright/test";
import { expect, signIn, test } from "./fixtures";
import { confirmedOrder, createDraftFromOrder, issueDraft, seedInvoiceWorld, setBusinessDetails } from "./invoice-helpers";
import { createOrder } from "./orders-helpers";

// The thermal receipt: the page is as wide as the paper, has no margin and no extra blank length, and always prints as ONE
// page. Chromium ignores `size: 80mm auto` (a width with `auto` is not valid CSS), so the page height is also set from the
// receipt's own height. Checked with print-media emulation and Chromium's PDF output; a real printer is NOT used.
const PX_PER_MM = 96 / 25.4;
const PT_PER_MM = 72 / 25.4;

function pdfFacts(pdf: Buffer): { pages: number; boxes: number[][] } {
  const text = pdf.toString("latin1");
  return {
    pages: (text.match(/\/Type\s*\/Page[^s]/g) ?? []).length,
    boxes: [...text.matchAll(/\/MediaBox\s*\[([^\]]+)\]/g)].map((m) => m[1]!.trim().split(/\s+/).map(Number)),
  };
}

async function openThermal(page: Page, invoiceId: string) {
  await page.goto(`/invoices/${invoiceId}/print?layout=thermal`);
  await page.emulateMedia({ media: "print" });
  await expect(page.getByTestId("invoice-print")).toHaveAttribute("data-layout", "thermal");
}

/** The height the page was given, in mm, read from the rule the screen adds once it has measured the receipt. */
async function pageHeightMm(page: Page): Promise<number> {
  await expect.poll(() => page.evaluate(() => document.getElementById("thermal-page-height")?.textContent ?? "")).toMatch(/size: \d+mm \d+mm/);
  const css = await page.evaluate(() => document.getElementById("thermal-page-height")!.textContent ?? "");
  return Number(/size: \d+mm (\d+)mm/.exec(css)![1]);
}

test.describe("the thermal receipt prints as one page", () => {
  test.skip(({ viewport }) => !viewport || viewport.width > 400, "mobile project only");

  test("a short receipt: 80 mm wide, no margin, 4 mm side padding, no blank length, one page", async ({ page, freshTenant }) => {
    test.setTimeout(150_000);
    await setBusinessDetails(freshTenant, { phone: "0300-1112223", address: "Main Bazaar, Lahore", thermalMm: 80 });
    const seed = await seedInvoiceWorld(freshTenant);
    const order = await confirmedOrder(freshTenant, seed);
    await signIn(page, freshTenant);
    const invoiceId = await createDraftFromOrder(page, order.id);
    await issueDraft(page);
    await openThermal(page, invoiceId);

    // The rule that was asked for stays in the page as it is.
    const css = await page.evaluate(() => Array.from(document.querySelectorAll("style")).map((s) => s.textContent ?? "").join("\n"));
    expect(css).toContain("@page { size: 80mm auto; margin: 0; }");

    // The receipt is the paper's width, with 4 mm of padding inside, so text never touches the edges.
    const box = await page.getByTestId("invoice-print").evaluate((el) => {
      const s = getComputedStyle(el);
      return { width: el.getBoundingClientRect().width, left: parseFloat(s.paddingLeft), right: parseFloat(s.paddingRight), over: el.scrollWidth - el.clientWidth };
    });
    expect(Math.abs(box.width - 80 * PX_PER_MM)).toBeLessThan(0.6);
    expect(Math.abs(box.left - 4 * PX_PER_MM)).toBeLessThan(0.3);
    expect(Math.abs(box.right - 4 * PX_PER_MM)).toBeLessThan(0.3);
    expect(box.over).toBeLessThanOrEqual(1);

    // Nothing around the receipt is as tall as the screen: no blank length is added below it. (The body's own height is
    // measured: the height of the document itself can never be less than the window's.)
    const blank = await page.getByTestId("invoice-print").evaluate((el) => {
      let forced = 0;
      for (let n: Element | null = el; n; n = n.parentElement) forced = Math.max(forced, parseFloat(getComputedStyle(n).minHeight) || 0);
      return { forced, below: document.body.getBoundingClientRect().bottom - el.getBoundingClientRect().bottom };
    });
    expect(blank.forced).toBe(0);
    expect(blank.below).toBeLessThanOrEqual(2);

    // The page is given the receipt's height (rounded up, with a little room), and the PDF is one page of that size.
    const heightMm = await pageHeightMm(page);
    const receiptMm = (await page.getByTestId("invoice-print").evaluate((el) => el.getBoundingClientRect().height)) / PX_PER_MM;
    expect(heightMm).toBeGreaterThanOrEqual(Math.ceil(receiptMm));
    expect(heightMm).toBeLessThanOrEqual(Math.ceil(receiptMm) + 6);
    const facts = pdfFacts(await page.pdf({ preferCSSPageSize: true }));
    expect(facts.pages).toBe(1);
    expect(Math.abs(facts.boxes[0]![2]! - 80 * PT_PER_MM)).toBeLessThan(1.5);
    expect(Math.abs(facts.boxes[0]![3]! - heightMm * PT_PER_MM)).toBeLessThan(1.5);
  });

  test("a 60-line receipt still prints as one page", async ({ page, freshTenant }) => {
    test.setTimeout(150_000);
    await setBusinessDetails(freshTenant, { phone: "0300-1112223", address: "Main Bazaar, Lahore", thermalMm: 80 });
    const seed = await seedInvoiceWorld(freshTenant);
    const ids = Array.from({ length: 60 }, () => randomUUID());
    const inserted = await freshTenant.client.from("products").insert(ids.map((id, i) => ({ id, name: `Bulk Medicine ${String(i).padStart(2, "0")}`, unit: "strip", selling_price: "10.00" })));
    expect(inserted.error).toBeNull();
    const order = await createOrder(freshTenant, seed.storeId, ids.map((id) => ({ product_id: id, quantity: 2, unit: "strip" })), { confirm: true });
    await signIn(page, freshTenant);
    const invoiceId = await createDraftFromOrder(page, order.id);
    await issueDraft(page);
    await openThermal(page, invoiceId);

    await expect(page.getByTestId("print-line")).toHaveCount(60);
    const heightMm = await pageHeightMm(page);
    expect(heightMm).toBeGreaterThan(400); // far taller than any fixed page
    const facts = pdfFacts(await page.pdf({ preferCSSPageSize: true }));
    expect(facts.pages).toBe(1);
    expect(Math.abs(facts.boxes[0]![3]! - heightMm * PT_PER_MM)).toBeLessThan(1.5);
  });

  test("the paper width of Settings is used for the page and the receipt", async ({ page, freshTenant }) => {
    test.setTimeout(150_000);
    await setBusinessDetails(freshTenant, { phone: "0300-1112223", address: "Main Bazaar, Lahore", thermalMm: 58 });
    const seed = await seedInvoiceWorld(freshTenant);
    const order = await confirmedOrder(freshTenant, seed);
    await signIn(page, freshTenant);
    const invoiceId = await createDraftFromOrder(page, order.id);
    await issueDraft(page);
    await openThermal(page, invoiceId);

    const css = await page.evaluate(() => Array.from(document.querySelectorAll("style")).map((s) => s.textContent ?? "").join("\n"));
    expect(css).toContain("@page { size: 58mm auto; margin: 0; }");
    const width = await page.getByTestId("invoice-print").evaluate((el) => el.getBoundingClientRect().width);
    expect(Math.abs(width - 58 * PX_PER_MM)).toBeLessThan(0.6);
    await pageHeightMm(page);
    const facts = pdfFacts(await page.pdf({ preferCSSPageSize: true }));
    expect(facts.pages).toBe(1);
    expect(Math.abs(facts.boxes[0]![2]! - 58 * PT_PER_MM)).toBeLessThan(1.5);
  });

  test("the A4 layout is not touched", async ({ page, freshTenant }) => {
    test.setTimeout(150_000);
    await setBusinessDetails(freshTenant, { phone: "0300-1112223", address: "Main Bazaar, Lahore", thermalMm: 80 });
    const seed = await seedInvoiceWorld(freshTenant);
    const order = await confirmedOrder(freshTenant, seed);
    await signIn(page, freshTenant);
    const invoiceId = await createDraftFromOrder(page, order.id);
    await issueDraft(page);

    await page.goto(`/invoices/${invoiceId}/print?layout=a4`);
    await page.emulateMedia({ media: "print" });
    await expect(page.getByTestId("invoice-print")).toHaveAttribute("data-layout", "a4");
    const facts = await page.evaluate(() => ({
      thermalRule: document.getElementById("thermal-page-height") !== null,
      css: Array.from(document.querySelectorAll("style")).map((s) => s.textContent ?? "").join("\n"),
      shellMinHeight: parseFloat(getComputedStyle(document.querySelector(".min-h-dvh")!).minHeight),
      maxWidth: getComputedStyle(document.querySelector('[data-layout="a4"]')!).maxWidth,
    }));
    expect(facts.thermalRule).toBe(false);
    expect(facts.css).not.toContain("80mm");
    expect(facts.shellMinHeight).toBeGreaterThan(0); // the application shell keeps its screen height on A4, as before
    expect(facts.maxWidth).toBe("none"); // the A4 sheet still uses the whole printable width
    const pdf = pdfFacts(await page.pdf({ format: "A4" }));
    expect(pdf.pages).toBe(1);
  });
});

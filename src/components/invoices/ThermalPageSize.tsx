"use client";

import { useEffect } from "react";
import { thermalPageHeightMm, thermalPageRule } from "@/lib/invoices/thermal";

/**
 * Gives the page of a thermal receipt the receipt's own height, so it always prints as one page (see lib/invoices/thermal).
 * The rule is added to the document while this receipt is on screen and removed with it, so no other page is affected.
 * It is measured again whenever the receipt changes size and just before printing.
 */
export function ThermalPageSize({ widthMm, receiptId }: { widthMm: number; receiptId: string }) {
  useEffect(() => {
    const receipt = document.getElementById(receiptId);
    if (!receipt) return;
    const style = document.createElement("style");
    style.id = "thermal-page-height";
    document.head.appendChild(style);
    const apply = () => {
      style.textContent = thermalPageRule(widthMm, thermalPageHeightMm(receipt.getBoundingClientRect().height));
    };
    apply();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(apply);
    observer?.observe(receipt);
    window.addEventListener("beforeprint", apply);
    return () => {
      observer?.disconnect();
      window.removeEventListener("beforeprint", apply);
      style.remove();
    };
  }, [widthMm, receiptId]);
  return null;
}

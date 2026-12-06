---
id: 001
title: Thermal receipt prints as one page
stage: green
date: 2026-12-06
surface: agent
model: claude-sonnet-5-5
feature: none
branch: thermal-print-single-page
user: ImtiazAli865
command: none
labels: ["print","invoice","thermal"]
links:
  spec: specs/006-invoices-printing/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - src/lib/invoices/thermal.ts
 - src/components/invoices/ThermalPageSize.tsx
 - src/components/invoices/InvoicePrintView.tsx
 - src/app/(app)/invoices/[id]/print/page.tsx
 - tests/unit/thermal-page.test.ts
 - tests/e2e/invoice-thermal-single-page.spec.ts
 - tests/e2e/invoice-print.spec.ts
tests:
 - tests/unit/thermal-page.test.ts (3 passed)
 - invoice-thermal-single-page and invoice-print browser tests, mobile (11 passed; the first runs failed only because the paused test database was not reachable, and two checks of my own test were corrected)
 - the 4 new browser tests run against the old code: 3 failed (margin 3mm, no page height) and the A4 test passed
 - npm run lint, npx tsc --noEmit, tests/unit (85 files, 936 tests passed)
---

## Prompt

On the thermal invoice print page (`/invoices/[id]/print?layout=thermal`), set `@page { size: 80mm auto; margin: 0 }`. Make the receipt container `width: 80mm` with `padding: 0 4mm` so text never touches the edges. Remove any `min-h-screen` / `h-screen` / fixed heights on the print wrapper so no blank length is added. Make sure it always prints as a single page. Don't change the A4 layout.

## Response snapshot

A probe showed that Chromium ignores `size: 80mm auto` (a width with `auto` is not valid CSS) and falls back to a fixed page, so a 60-line receipt printed on 2 pages, while `size: 80mm 400mm` gave one page. The requested rule is kept as written, and the page also gets the receipt's measured height (rounded up, plus 3 mm) from a small client component, so it prints as one page. The receipt is the paper's width with 4 mm side padding; the only forced height found, the application shell's `min-h-dvh`, is reset for this layout only. The paper width still comes from Settings (80 mm by default). The A4 layout is not changed.

## Outcome

- Impact: thermal receipts have no margin, no blank length and one page, in Chromium's PDF output.
- Tests: see above; a real printer was not used.
- Files: see the list above.
- Next prompts: restore the paused test project, run the browser tests, then commit.
- Reflection: the first browser run failed in under a second on every test because the test database was unreachable.

## Evaluation notes (flywheel)

- Failure modes observed: the free test database project pauses after about a week without use.
- Next experiment: a check at the start of a test run that the test project answers.

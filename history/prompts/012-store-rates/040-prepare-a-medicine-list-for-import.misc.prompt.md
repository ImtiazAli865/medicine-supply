---
id: 040
title: Prepare a medicine list for import
stage: misc
date: 2026-11-28
surface: agent
model: claude-sonnet-5-5
feature: 012-store-rates
branch: master
user: ImtiazAli865
command: none
labels: ["import","catalog","demo"]
links:
  spec: specs/002-setup-catalog-import/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/012-store-rates/040-prepare-a-medicine-list-for-import.misc.prompt.md
tests:
 - a temporary check ran the converted file through the app's CSV reader and row rules (122 rows, none invalid); the check was then deleted
---

## Prompt

With a CSV file of medicine names and rates attached (translated from Roman Urdu): the medicines in this file need to be imported into the client account; correct it so that it can be imported. The file's contents are the owner's price list and are left out of this record.

## Response snapshot

A copy was written next to the original, outside the repository, with the app's column headings: name, unit and selling price. Names are unchanged. Two assumptions were stated for the owner to confirm: the rate is the selling price, and the unit is "pack". One row with a zero rate was left without a price. The owner imports it; nothing was imported by the assistant.

## Outcome

- Impact: none on the code or the database.
- Tests: see above; the import screen itself was not used.
- Files: the converted list is outside the repository.
- Next prompts: the owner checks the assumptions and imports.
- Reflection: the list has no strength or maker columns, so those stay empty rather than guessed from the names.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Next experiment: none.

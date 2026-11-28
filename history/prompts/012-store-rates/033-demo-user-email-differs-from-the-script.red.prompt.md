---
id: 033
title: Demo user email differs from the script
stage: red
date: 2026-11-28
surface: agent
model: claude-sonnet-5-5
feature: 012-store-rates
branch: master
user: ImtiazAli865
command: none
labels: ["deployment","accounts","supabase"]
links:
  spec: supabase/seed/provision-owner.sql
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/012-store-rates/033-demo-user-email-differs-from-the-script.red.prompt.md
tests:
 - none run
---

## Prompt

A screenshot without text of the Supabase users list of the development project, showing two users. Email addresses are left out of this record.

## Response snapshot

The address in the list is not the one written in the script: three digits are missing. Create the user with the intended address and run the script again, or, only if the listed address really belongs to the owner or client, use it in the script. A query was given to see which users already have a business.

## Outcome

- Impact: none; nothing was changed by the assistant.
- Tests: none run.
- Files: this record, not committed.
- Next prompts: the owner creates the user and runs the script.
- Reflection: a demo address that nobody controls would send password emails to a stranger.

## Evaluation notes (flywheel)

- Failure modes observed: a typed email that did not match.
- Next experiment: none.

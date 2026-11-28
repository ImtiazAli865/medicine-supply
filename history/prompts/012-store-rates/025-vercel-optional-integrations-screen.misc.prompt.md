---
id: 025
title: Vercel optional integrations screen
stage: misc
date: 2026-11-28
surface: agent
model: claude-sonnet-5-5
feature: 012-store-rates
branch: master
user: ImtiazAli865
command: none
labels: ["deployment","vercel"]
links:
  spec: guides/deployment.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/012-store-rates/025-vercel-optional-integrations-screen.misc.prompt.md
tests:
 - none run
---

## Prompt

A screenshot without text: the Vercel project was created, and a screen offers an optional Supabase integration with an Add button and a Deploy button.

## Response snapshot

Do not add the integration, since the app uses an existing Supabase project. Press Deploy, provided the two settings were added; otherwise add them first.

## Outcome

- Impact: none on the code.
- Tests: none run.
- Files: this record, not committed.
- Next prompts: the build result and the address.
- Reflection: nothing to add.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Next experiment: none.

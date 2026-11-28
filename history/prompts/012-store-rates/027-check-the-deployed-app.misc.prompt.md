---
id: 027
title: Check the deployed app
stage: misc
date: 2026-11-28
surface: agent
model: claude-sonnet-5-5
feature: 012-store-rates
branch: master
user: ImtiazAli865
command: none
labels: ["deployment","vercel","verification"]
links:
  spec: guides/deployment.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/012-store-rates/027-check-the-deployed-app.misc.prompt.md
tests:
 - read-only checks of the deployed app from outside (see the response)
---

## Prompt

https://medicine-supply-gamma.vercel.app/sign-in?next=%2F

## Response snapshot

Checked from outside, read-only: the sign-in, offline and forgot-password pages answer; http redirects to https; the service worker and all 62 files of the offline list load; nine API routes answer 401 and five pages redirect without sign-in; the browser files point to the DEV project and hold only the publishable key; anonymous reads of four tables are refused. The Supabase project still allows new sign-ups, so the owner is asked to turn that off and to set the address for password emails.

## Outcome

- Impact: a trial deployment on test data is reachable.
- Tests: signed-in use, offline use on a phone and the password email were not checked.
- Files: this record, not committed.
- Next prompts: the owner's Supabase settings and phone checks.
- Reflection: the app has no web app manifest, so it cannot be installed as an app, only opened in the browser.

## Evaluation notes (flywheel)

- Failure modes observed: open sign-ups on a project now behind a public address.
- Next experiment: add the sign-up setting to the deployment guide.

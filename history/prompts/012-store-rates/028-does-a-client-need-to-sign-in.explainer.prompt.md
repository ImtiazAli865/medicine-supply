---
id: 028
title: Does a client need to sign in
stage: explainer
date: 2026-11-28
surface: agent
model: claude-sonnet-5-5
feature: 012-store-rates
branch: master
user: ImtiazAli865
command: none
labels: ["deployment","accounts"]
links:
  spec: specs/001-auth-products-stores/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/012-store-rates/028-does-a-client-need-to-sign-in.explainer.prompt.md
tests:
 - none run
---

## Prompt

If I give this to a client, will they also have to sign in? (translated from Roman Urdu)

## Response snapshot

Yes. There is no self-registration: the owner creates a user in Supabase and links it to a business with the provisioning script. A client who is another supplier gets an own account and own business, so the data stays separate; sharing the owner's login would show the owner's data. Medicine stores have no login in this app. Giving it to a client is commercial use, which needs Vercel Pro and a production database.

## Outcome

- Impact: none on the code.
- Tests: none run.
- Files: this record, not committed.
- Next prompts: which kind of client is meant.
- Reflection: nothing to add.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Next experiment: none.

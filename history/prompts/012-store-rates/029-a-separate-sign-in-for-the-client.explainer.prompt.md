---
id: 029
title: A separate sign-in for the client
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
 - history/prompts/012-store-rates/029-a-separate-sign-in-for-the-client.explainer.prompt.md
tests:
 - none run
---

## Prompt

No, I mean: right now I sign in with my personal Gmail, which I added. I would like some other way: I send the client this Vercel link once and the client signs in some other way. What would have to be done for that? (translated from Roman Urdu)

## Response snapshot

The app signs in with email and password only; other methods would need code. Without code, the owner can create a second user for the client in Supabase, auto-confirmed with a password the owner chooses, and link it to its own demo business with a short SQL script, so the owner's data stays private. Sharing the owner's business instead is possible but gives full access.

## Outcome

- Impact: none on the code; nothing was changed in Supabase by the assistant.
- Tests: the second sign-in was not tried.
- Files: this record, not committed.
- Next prompts: the owner creates the account, or says the client should see the owner's data.
- Reflection: the earlier answer assumed a permanent client, not a demonstration.

## Evaluation notes (flywheel)

- Failure modes observed: the first answer did not match the question.
- Next experiment: none.

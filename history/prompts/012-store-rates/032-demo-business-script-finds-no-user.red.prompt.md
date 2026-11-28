---
id: 032
title: Demo business script finds no user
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
 - history/prompts/012-store-rates/032-demo-business-script-finds-no-user.red.prompt.md
tests:
 - none run
---

## Prompt

A screenshot without text of the Supabase SQL editor on the development project: the demo business script, with an email address filled in, failed with "null value in column user_id of relation profiles violates not-null constraint". The address is left out of this record.

## Response snapshot

The script found no user with that email, so nothing was created. Create the user under Authentication, Users, with auto confirm, check that the address matches exactly, and run the same script again.

## Outcome

- Impact: none; the failed statement created nothing.
- Tests: none run.
- Files: this record, not committed.
- Next prompts: the owner creates the user and runs the script again.
- Reflection: the steps should have said to confirm the user appears in the list before running the script.

## Evaluation notes (flywheel)

- Failure modes observed: the script's error message does not say that the email was not found.
- Next experiment: give a check query together with the script.

---
id: 024
title: Vercel new project screen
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
 - history/prompts/012-store-rates/024-vercel-new-project-screen.misc.prompt.md
tests:
 - none run
---

## Prompt

A screenshot without text of the Vercel "New Project" screen for the repository, branch master, with the Next.js preset and the Environment Variables section closed.

## Response snapshot

The screen is right as it is. Open Environment Variables and add the two public Supabase settings before pressing Create Project.

## Outcome

- Impact: none on the code.
- Tests: none run.
- Files: this record, not committed.
- Next prompts: the owner creates the project.
- Reflection: nothing to add.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Next experiment: none.

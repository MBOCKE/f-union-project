---
name: f-union-2027-refonte
description: "Use for planning or implementing the F-UNION Africa Summit 2027 website refonte; read its roadmap and preserve decisions, approvals, and handoff context."
---

# F-UNION 2027 Website Refonte

Use this skill for any planning, content, design, or implementation task belonging to the 2027 website refonte.

## Mandatory context

1. Read [`docs/refonte-2027/ROADMAP.md`](../../../docs/refonte-2027/ROADMAP.md), [`docs/refonte-2027/CAHIER-DES-CHARGES.md`](../../../docs/refonte-2027/CAHIER-DES-CHARGES.md), and [`docs/refonte-2027/MILESTONE-COMMITS.md`](../../../docs/refonte-2027/MILESTONE-COMMITS.md) before scoping or editing. They contain the plan, source requirements/design reference, decisions, acceptance criteria, inputs still needed, and commit boundaries.
2. For repository/code work, also follow [`f-union-project-handoff`](../f-union-project-handoff/SKILL.md) and its project map. The live source and current Git worktree outrank historical notes.
3. Check `git status --short` and inspect the relevant diff before editing. Preserve all pre-existing work.

## Working rules

- The roadmap is a proposal and baseline, not proof that an item is complete. Confirm status, dates, owners, and approvals with current project evidence; never infer completion from an old due date.
- Treat the cahier des charges' texts as proposals that require Communication approval, the bracketed items as missing input, and its palette as provisional until DA confirmation. Preserve the 2026 content in an archive rather than deleting it; verify rights and routes first.
- Keep public-facing copy in French unless the approved content requires another language. Do not invent dates, prices, statistics, biographies, partner claims, contact details, or event features.
- Treat approval of names, biographies, photos/rights, prices, participation figures, legal copy, and public submissions as a prerequisite to publication.
- Keep the existing Next.js/TypeScript architecture and make the smallest complete change. Reuse typed feature data and shared components where they fit; do not add a CMS, custom payment system, or data store without an explicit decision.
- Do not enable a purchase CTA until the offer and a complete test purchase are approved. Do not publish user submissions automatically; moderation and consent must be defined first.
- Do not describe a Web3Forms interest notification as a newsletter subscription or double opt-in. Newsletter automation requires the selected provider, account/list destination, consent and confirmation flow.
- Never read, print, or expose `.env` or `.env.local` values. Refer only to variable names when necessary.
- Update the relevant roadmap status/decision only when backed by evidence; document the proof or validation needed for completion.
- Keep each deliverable action in its own commit, aligned to the milestone boundaries. Record actual commit SHAs and validation in the milestone register; do not make future-dated commits or squash milestone history.
- Validate the changed behavior with the smallest relevant lint/build command. Do not claim external integrations work based on a local build alone.

## Handoff requirements

At completion, report the files changed, behavior delivered, checks run, unresolved approvals/blockers, and the next roadmap item. Leave enough context for another agent to continue without relying on chat history.

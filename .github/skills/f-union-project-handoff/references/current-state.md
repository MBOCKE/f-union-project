# Continuation snapshot

This is a point-in-time handoff note, not a source of truth. Re-check the worktree and current files before relying on it.

## Refonte update — 2026-12-21

The current 2027 refonte requirements, approvals, and blockers are tracked in [`ROADMAP.md`](../../../../docs/refonte-2027/ROADMAP.md) and [`CAHIER-DES-CHARGES.md`](../../../../docs/refonte-2027/CAHIER-DES-CHARGES.md). Current implementation status:

- The home page shows the confirmed Paris, Coffee Talk, and Douala Summit dates; unverified attendance/speaker counts and the old May 28 programme card are no longer presented as 2027 facts.
- Historical speakers and detailed programme routes are temporarily held behind "to be confirmed" states; source data/components remain in the repository.
- Three 2027 logo variants supplied by the user have been moved from `public/` to `src/core/assets/brand/`; the navbar selects colour/white variants for background contrast, and the footer uses white. The monochrome black variant remains available for future use.
- `/communique-presse` now has its own French page heading and a clear Notion-unavailable state. Local build/browser checks show the configured `NOTION_TOKEN` is rejected with HTTP 401; the user must correct it locally.
- The newsletter-interest dialog is explicit that Web3Forms is only a notification, not an automated newsletter. A mocked UI attempt did not reach the network because `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is unavailable in the tested app.
- The palette remains provisional pending Direction artistique approval. Newsletter consent/legal wording, provider/double opt-in, speaker/programme content, partner claims/logos, and user-provided operational details still require approval.
- On the current worktree, `npm run build` passes and targeted ESLint exits successfully with warnings only. No Web3Forms request with actual contact data was sent.

## Worktree state observed

At handoff creation, `git status --short` showed one user change:

```text
M src/features/recruitment/constants/roles.ts
```

The diff changes the title for the role whose slug is `charge-finances-douala` from `Chargé·e de Finances - Terrain Douala` to `Chargé·e de Finances`. The slug and all other role data were unchanged in that diff. This title edit was already present and was not made as part of creating this skill. Preserve it; do not discard or reset it.

The current UI uses role titles in listing/detail views and in the application subject, while the stable slug is used for generated detail URLs and upload paths. If asked to continue this title update, check whether any related display copy or tests need alignment without changing the route slug by accident.

## Immediate context and open verification

- The user asked for a project-specific skill so another agent can take over with context. The skill and reference notes in this folder are that deliverable.
- The 2027 website refonte plan and commit register are in [`docs/refonte-2027/ROADMAP.md`](../../../../docs/refonte-2027/ROADMAP.md) and [`docs/refonte-2027/MILESTONE-COMMITS.md`](../../../../docs/refonte-2027/MILESTONE-COMMITS.md), with execution rules in [the refonte skill](../../f-union-2027-refonte/SKILL.md). Verify approvals and implementation status against current source.
- At the 2026-12-20 refonte planning baseline, `git status --short` was clean before the roadmap and skill files were added. The role-title change described above is historical and was not in that baseline; always re-check the live worktree.
- The earlier handoff note predates the current 2027 refonte request. Its finance-role title change is historical context, not a request to continue that unrelated edit.
- Planning commit `262b2fe` and first implementation commit `0649b44` were created separately. The implementation is not production-ready until lint/build, visual, Web3Forms, and data-collection-text checks are completed; Node/npm were unavailable in that environment.
- `FORM-STRUCTURE.md` predates the current recruitment flow in several areas; use it as background only and verify current source.
- Run the focused lint/build checks when a Node/npm toolchain is available; there is no test script in `package.json`.

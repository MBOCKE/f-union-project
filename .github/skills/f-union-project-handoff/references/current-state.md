# Continuation snapshot

This is a point-in-time handoff note, not a source of truth. Re-check the worktree and current files before relying on it.

## Worktree state observed

At handoff creation, `git status --short` showed one user change:

```text
M src/features/recruitment/constants/roles.ts
```

The diff changes the title for the role whose slug is `charge-finances-douala` from `Chargé·e de Finances - Terrain Douala` to `Chargé·e de Finances`. The slug and all other role data were unchanged in that diff. This title edit was already present and was not made as part of creating this skill. Preserve it; do not discard or reset it.

The current UI uses role titles in listing/detail views and in the application subject, while the stable slug is used for generated detail URLs and upload paths. If asked to continue this title update, check whether any related display copy or tests need alignment without changing the route slug by accident.

## Immediate context and open verification

- The user asked for a project-specific skill so another agent can take over with context. The skill and reference notes in this folder are that deliverable.
- The 2027 website refonte plan is in [`docs/refonte-2027/ROADMAP.md`](../../../../docs/refonte-2027/ROADMAP.md), with execution rules in [the refonte skill](../../f-union-2027-refonte/SKILL.md). The roadmap is a proposal; verify approvals and implementation status against current source.
- At the 2026-12-20 refonte planning baseline, `git status --short` was clean before the roadmap and skill files were added. The role-title change described above is historical and was not in that baseline; always re-check the live worktree.
- The earlier handoff note predates the current 2027 refonte request. Its finance-role title change is historical context, not a request to continue that unrelated edit.
- `FORM-STRUCTURE.md` predates the current recruitment flow in several areas; use it as background only and verify current source.
- No tests were run for this documentation-only addition. If continuing code work, run the focused lint/build checks appropriate to the change.

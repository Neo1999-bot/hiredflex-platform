# HiredFlex release evidence refresh — 1 January 2027

## Purpose and evidence boundary

This is a read-only release-evidence refresh committed on a branch from current `main`. It does not alter application behaviour, identity configuration, data, migrations, deployment settings or prototype content. It does not replace the full Preview acceptance procedure in [PREVIEW-INDEPENDENT-IDENTITY-ACCEPTANCE.md](PREVIEW-INDEPENDENT-IDENTITY-ACCEPTANCE.md).

## Repository snapshot

- Default branch: `main`.
- Current main tip observed during the compare: `f3d578a255e3b7072c62246bc2ea5c30e276c51b`. PR #32 still targets its older recorded base `aa8026e87c7537bcfb3a760f37cdf8f96132c0e9`; the 27-ahead/107-behind comparison is against current main.
- PR #1 is closed and merged; `phase-5-postgres-verification` is historical.
- PR #32 is open and unmerged at `dbabcb257de0faf233798731bde7891df8885471`, based on main `aa8026e87c7537bcfb3a760f37cdf8f96132c0e9`. GitHub reports it non-mergeable. The current comparison is diverged: 27 commits ahead and 107 behind. Do not merge, force-rebase or overwrite this branch as part of this evidence note.
- PR #26 is open and unmerged; GitHub reports it non-mergeable. Its signed onboarding and synthetic persisted identity/company/assignment isolation work must be reviewed as existing evidence, not reimplemented in parallel.
- PR #28 and #27 remain drafts for optional Vercel analytics and speed insights. They are not Phase 6 acceptance substitutes.

## Exact code-bearing CI evidence

- PR #32 code head `42eb9c1714eddabf8daa8f9fed8e61d84a892642`: GitHub Actions run [47616576348](https://github.com/Neo1999-bot/hiredflex-platform/actions/runs/47616576348) completed successfully. The PR description records 278 tests across 21 files, Node 24 typecheck/build/packaged startup/lint/format, PostgreSQL 18 lifecycle, disposable `pg_dump`/`pg_restore`, restored table/history/constraint/index checks and unchanged source.
- PR #26 code head `3ac6c64738f828a8bc884989f970bf8e1a2a8ae0`: GitHub Actions run [42173260357](https://github.com/Neo1999-bot/hiredflex-platform/actions/runs/42173260357) completed successfully. Its PR record describes synthetic signed onboarding and persisted account/role/company/assignment isolation. This is CI evidence, not live Clerk browser acceptance.
- Current PR #32 documentation head `dbabcb257de0faf233798731bde7891df8885471`: no pull-request workflow run was returned for this exact SHA. The exact documentation head is therefore not CI-verified.
- The latest returned push workflow run for the earlier main revision `aa8026e87c7537bcfb3a760f37cdf8f96132c0e9` is [41357937079](https://github.com/Neo1999-bot/hiredflex-platform/actions/runs/41357937079), successful. It is historical main evidence, not evidence for current main `f3d578a255e3b7072c62246bc2ea5c30e276c51b` or the open PR heads.

## Phase boundary

- Phase 5 owns PostgreSQL migration/lifecycle, rollback, concurrency and disposable backup/restore verification.
- Phase 6 owns the web workspaces, managed identity, onboarding and role-scoped access.
- PR #32 documents the Phase 5 backup/restore rehearsal and reconciles stale Phase 5/6 claims. Its branch is not integrated into main.
- PR #26 already contains synthetic onboarding and persisted isolation verification. Do not duplicate that work; the missing evidence is independent browser/provider acceptance.

## Live Preview acceptance — not run

The existing [independent Preview acceptance procedure](PREVIEW-INDEPENDENT-IDENTITY-ACCEPTANCE.md) remains the execution authority. This refresh did not sign in, mutate a Preview database, create provider identities, or inspect protected browser sessions.

Still unverified:

1. Verified-email Clerk sign-in and first-time onboarding in a browser.
2. Returning session persistence, refresh, token renewal and sign-out.
3. Candidate profile/skills and complete application lifecycle in the browser.
4. Employer company-scoped vacancy/applicant journey.
5. Recruiter assignment-scoped review journey.
6. Cross-account, cross-company, wrong-role and unassigned-recruiter negative controls.
7. Browser console/network, mobile viewport, keyboard/focus/accessibility and safe synthetic cleanup.

A Preview deployment marked READY or synthetic SQL-backed CI PASS is not a browser/provider PASS. Production acceptance is a separate gate and was not attempted.

## Figma Make inspection

Reference: [HiredFlex Stage 1 prototype](https://www.figma.com/make/xNiwwAOZfsOz5tjWHEDmeK/HiredFlex-%E2%80%94-Stage-1-COMPLETE-%E2%80%94-26-Sep-2026).

The Figma embedded view opened in this run, but returned only a thread surface, not the Make frames or rendered screen content. The available Figma metadata, screenshot and design-context endpoints do not support `/make/` files; the Make session/inspection route is not available through the connected Figma tools in this run. No frames, interactions, tokens, components or source assets were inspected, and no Figma content was changed.

The application route/API map in [PHASE-6.md](PHASE-6.md) remains a comparison target, not a verified Figma frame-to-route map. Visual parity is **UNKNOWN**. Preserve accepted prototype Stages 1–2. Do not infer design defects from unavailable frames or claim automatic two-way synchronization.

## Release decision

**NO-GO — approved MVP acceptance is not complete.**

Must-fix evidence gates are exact-head CI for the intended integration revision and the independent synthetic Preview browser/provider journey above. Production identity/runtime, privacy/retention, backup/restore governance, mobile/accessibility and actual Figma visual comparison remain separate release checks. Interviews, offers, CV uploads, notifications, billing, automated screening and optional redesign remain deferred.

No PR was merged, no Production change or live migration was made, no real candidate data was used, no paid resource was provisioned and no external communication or business/legal commitment was made.

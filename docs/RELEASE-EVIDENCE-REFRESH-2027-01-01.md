# HiredFlex release evidence refresh — 2 January 2027

## Purpose and evidence boundary

This is a bounded release-evidence refresh committed on a branch from current `main`. It does not alter application behaviour, identity configuration, data, migrations, deployment settings or prototype content. It does not replace the full Preview acceptance procedure in [PREVIEW-INDEPENDENT-IDENTITY-ACCEPTANCE.md](PREVIEW-INDEPENDENT-IDENTITY-ACCEPTANCE.md).

## Repository snapshot

- Default branch: `main`; repository access confirms read/write permission for the connected GitHub identity.
- Current main tip used as the base of PR #34: `f3d578a255e3b7072c62246bc2ea5c30e276c51b`.
- PR #34 is open, draft and unmerged: [Document refreshed HiredFlex MVP release evidence](https://github.com/Neo1999-bot/hiredflex-platform/pull/34). Current head `245c7e16ba85b65265c67b4a7b92cdd8b4b1d03e`, base `main`, base SHA above. The branch contains the release evidence note; no application code, schema or deployment changes.
- PR #32 remains open and non-mergeable at `dbabcb257de0faf233798731bde7891df8885471`, based on older main `aa8026e87c7537bcfb3a760f37cdf8f96132c0e9`. Its recorded comparison is 27 ahead / 107 behind current main. Do not merge, force-rebase or overwrite it without a separate reviewed integration plan.
- PR #26 remains open and non-mergeable. Its existing synthetic signed onboarding and persisted identity/company/assignment isolation work must be reviewed as existing evidence, not reimplemented in parallel.
- PRs #27 and #28 are optional analytics/speed-insights drafts, not Phase 6 acceptance substitutes. PRs #20, #21, #22 and #14 remain open historical/stacked work and require individual disposition; PR #1 is closed/merged.

## Exact-head CI evidence refreshed 2 January 2027

- Current main base `f3d578a255e3b7072c62246bc2ea5c30e276c51b`: push workflow run [50454077529](https://github.com/Neo1999-bot/hiredflex-platform/actions/runs/50454077529) completed successfully. The `verify` job passed dependency installation, typecheck, build, packaged startup, lint, formatting, automated tests and disposable PostgreSQL verification.
- PR #34 prior head `26cfd2ebb6de94b16ee52ab94fd4af6fdd2102ed`: pull-request workflow run [53098465973](https://github.com/Neo1999-bot/hiredflex-platform/actions/runs/53098465973) completed successfully. Job `verify` passed npm ci, typecheck, build, packaged startup, lint, format check, tests and `db:verify`. The dependency advisory diagnostic was skipped; it is diagnostic-only in the workflow.
- The subsequent documentation-only update `245c7e16ba85b65265c67b4a7b92cdd8b4b1d03e` was fetched back from GitHub and verified. Exact-head pull-request and push workflow lookups returned no runs at the time of this check; therefore the updated head is **not yet CI-verified**. The prior successful run does not certify this later commit.
- PR #32 code head `42eb9c1714eddabf8daa8f9fed8e61d84a892642`: prior successful CI run [47616576348](https://github.com/Neo1999-bot/hiredflex-platform/actions/runs/47616576348) records 278 tests across 21 files, Node 24 quality/startup checks, PostgreSQL 18 lifecycle and actual disposable `pg_dump`/`pg_restore`. This is evidence for that code head, not the later PR #32 documentation head.
- PR #26 code head `3ac6c64738f828a8bc884989f970bf8e1a2a8ae0`: prior successful CI run [42173260357](https://github.com/Neo1999-bot/hiredflex-platform/actions/runs/42173260357) records 284 tests across 21 files, synthetic signed onboarding and persisted account/role/company/assignment isolation. This is CI evidence, not live Clerk browser acceptance.

## Phase boundary

- Phase 5 owns PostgreSQL migration/lifecycle, rollback, concurrency and disposable backup/restore verification.
- Phase 6 owns web workspaces, managed identity, onboarding and role-scoped access.
- PR #32 contains the backup/restore rehearsal and Phase 5/6 documentation reconciliation, but remains unmerged and divergent.
- PR #26 already contains synthetic onboarding and persisted isolation verification. Do not duplicate it; the missing evidence is independent browser/provider acceptance.

## Live Preview acceptance — not run

The existing [independent Preview acceptance procedure](PREVIEW-INDEPENDENT-IDENTITY-ACCEPTANCE.md) remains the execution authority. This refresh did not sign in, mutate a Preview database, create provider identities, inspect protected browser sessions or perform live-data tests.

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

The Figma Make file opened in the embedded thread surface on 2 January 2027, but that surface returned only a thread view. The installed skill registry returned no design-to-code skill; the available Make file-inspection route did not return actual frames or rendered screens. No frames, interactions, tokens, components or source assets were inspected, and no Figma content was changed.

Figma's current published documentation describes two distinct workflows: standard Make-to-GitHub push is one-way; a newer Make/local-code workflow supports repository branches and PRs but is documented as limited beta with setup and GitHub app authorisation requirements. Neither proves this HiredFlex Make file is connected to this repository. See [Figma Make GitHub workflow](https://help.figma.com/hc/en-us/articles/44220165255063) and [Make in local codebase](https://help.figma.com/hc/en-us/articles/40775535020695).

The application route/API map in [PHASE-6.md](PHASE-6.md) remains a comparison target, not a verified Figma frame-to-route map. Visual parity is **UNKNOWN**. Preserve accepted prototype Stages 1–2. Do not infer design defects from unavailable frames or claim automatic two-way synchronization.

## Release decision

**NO-GO — approved MVP acceptance is not complete.**

The prior exact-head CI gate for PR #34 passed at `26cfd2ebb6de94b16ee52ab94fd4af6fdd2102ed`. The later documentation-only head `245c7e16ba85b65265c67b4a7b92cdd8b4b1d03e` remains pending its own CI. Remaining must-fix evidence includes safe reconciliation/review of the divergent Phase 5 PR, independent synthetic Preview browser/provider journeys, production identity/runtime configuration and acceptance, and applicable privacy/retention, accessibility/mobile and design review gates. Figma visual comparison remains blocked. Interviews, offers, CV uploads, notifications, billing, automated screening and optional redesign remain deferred.

No PR was merged, no Production change or live migration was made, no real candidate data was used, no paid resource was provisioned and no external communication or business/legal commitment was made.

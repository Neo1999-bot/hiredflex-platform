# CODEX-05 backup/restore review — 3 December 2026

## Current disposition

PR [#20 — CODEX-05: verify disposable PostgreSQL backup and restore](https://github.com/Neo1999-bot/hiredflex-platform/pull/20) contains a substantive synthetic PostgreSQL 18 logical backup/restore rehearsal. It is **not integrated** and must not be treated as current-main or launch evidence.

This review is a read-only assessment of the existing PR and its recorded CI run. No branch rebase, merge, live database operation, provider operation or application-data mutation was performed.

## Refreshed repository evidence

- Current repository default branch: `main`.
- Current main SHA observed: `aa8026e87c7537bcfb3a760f37cdf8f96132c0e9`.
- PR #20 head: `08765881d1b4e6a2b7ffa0d7b56b827f99de211b` (`test/disposable-backup-restore`).
- PR #20 base at creation: `cda87732c0dac470ee2e0856df0815ab63cfff0`.
- GitHub compare reports the PR head as **1 commit ahead and 10 commits behind main**, status `diverged`.
- GitHub reports PR #20 open and non-mergeable. No submitted reviews or inline review threads were returned.
- Exact-head workflow [41014452079](https://github.com/Neo1999-bot/hiredflex-platform/actions/runs/41014452079) completed successfully. Job `123927495282` passed npm ci, typecheck, build, packaged startup, lint, format check, tests and PostgreSQL verification.

The CI result is historical exact-head evidence. It does not automatically transfer to a rebased/current-main revision.

## What PR #20 implements

The PR adds an opt-in CI-only `pg_dump` / `pg_restore` rehearsal to the existing disposable verifier. It restricts the source database name to the verifier's random `hiredflex_verify_<32 hex>` form, checks the source connection database name, and requires a hexadecimal Docker service container ID. The archive remains in memory. A second random restore database is created and compared against the source.

The recorded snapshot covers twelve public application tables, constraints, indexes, enums, sequences and four migration journal rows. The rehearsal also checks restored skill normalization, foreign-key rejection and active-application uniqueness, and compares snapshots after rejected writes. Cleanup is limited to the separately created restore database; the parent verifier owns source cleanup.

The exact CI run's `db:verify` step passed with the backup/restore requirement enabled. The PR description reports actual PostgreSQL 18 dump/restore execution and logical comparison, not merely unit mocks.

## Review risks before reuse

1. **Stale/diverged base:** first reconcile the ten commits since the PR's merge base. Do not merge this head as-is.
2. **Workflow coupling:** the PR modifies the shared PostgreSQL CI workflow to pass the service container ID and require the rehearsal. Confirm the current workflow's service/container context before porting.
3. **Verifier drift:** `scripts/verify-postgres.ts` changed on both the PR and subsequent main revisions. Port the bounded backup call into the current verifier only after reviewing the intervening diff.
4. **Command/container assumptions:** revalidate the Docker service ID format and availability of `pg_dump` / `pg_restore` in the current PostgreSQL image. Exact historical CI success is evidence for the old workflow only.
5. **Snapshot assumptions:** the implementation asserts twelve public base tables and four migration rows. Compare those expectations with current migrations/schema before reuse.
6. **Recovery scope:** this proves a disposable logical database rehearsal only. It does not establish Neon managed backups/PITR, production restore, external-store recovery, ownership/ACL restoration, RPO/RTO, capacity or launch readiness.
7. **Suppression/retention:** the PR documents a future suppression-ledger design; it does not implement erasure, a ledger, backup scrubbing or an effective retention policy.

## Required next engineering step

Create a fresh development branch from current `main`, compare the current verifier, workflow, migrations and tests with PR #20, then port only the still-valid isolated rehearsal. Run the complete Node 24 workflow and confirm the PostgreSQL job actually executes `pg_dump` and `pg_restore` on the exact new head. Keep the PR open for human review; do not merge or touch managed/production databases.

## PR #31 documentation CI — 4 December 2026

The documentation review itself is now verified on its exact head `30d431275a350d85f418617d16da175acea6f6cc`.

- Workflow [47048706457](https://github.com/Neo1999-bot/hiredflex-platform/actions/runs/47048706457): completed, conclusion **success**.
- Job `144054841559`: success.
- Completed steps: npm ci, typecheck, build, startup verification, lint, format check, tests and `db:verify`; all reported success.
- This is the repository's normal PostgreSQL verifier on PR #31. It does **not** execute the optional backup/restore rehearsal, because current main's workflow does not set `REQUIRE_BACKUP_RESTORE` or `TEST_POSTGRES_CONTAINER_ID`.
- PR #31 remains open and unmerged. GitHub reports it mergeable; no submitted human review was returned.
- Vercel's PR comment reports the documentation Preview deployment READY. This is deployment status, not authenticated application acceptance.

## Release-gate classification

- Disposable logical backup/restore: **historically tested on PR #20 exact head**.
- Current-main backup/restore: **not verified**.
- PR #31 documentation checks: **tested and passing on exact head**.
- Managed-provider recovery and Production restore: **not tested**.
- Figma visual comparison: **not tested by this review**.
- Authenticated Candidate/Employer/Recruiter browser acceptance: **not established by this review**.

This document records evidence and boundaries; it does not change policy, retention decisions, launch status or authority.

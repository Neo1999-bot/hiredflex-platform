# Phase 5 — Runtime verification and deployment preparation

Historical phase purpose: Phase 5 established disposable PostgreSQL evidence before
the Phase 6 web/identity increment. Current main already includes those web
workspaces and managed identity; production acceptance is still a separate gate.
Do not interpret the original deployment sequence below as missing implementation
to rebuild.

## Delivered in this increment

GitHub Actions runs the existing quality checks and a PostgreSQL 18 verification
script. `npm run db:verify` requires `TEST_DATABASE_ADMIN_URL` pointing to a
dedicated test server account with CREATEDB privilege. It deliberately does not
fall back to `DATABASE_URL`.

The script creates a randomly named disposable database, applies the checked-in
migrations twice, checks their journal count, exercises PostgreSQL normalization
and normalized uniqueness, rejects blank skills, preserves legacy requirements,
verifies transaction rollback, active application uniqueness and reapplication
after withdrawal, and proves a held vacancy row lock blocks opening on a second
connection. It closes connections and drops only the database it created.

The Phase 6 increment extends this gate with the HTTP
publish/apply/review/shortlist/withdraw/reapply workflow. CI run
[37466715604](https://github.com/Neo1999-bot/hiredflex-platform/actions/runs/37466715604)
passed on 6 October 2026 for PR head `9135397` against base `ad8aab6`
(GitHub test merge `7ecc453`). Job `112279480297` records the PostgreSQL 18
PASS line. The verifier now also sends two overlapping HTTP application
submissions and checks one application and one initial history event. See
[RELEASE-GATES.md](RELEASE-GATES.md) for scope and current evidence. The
26–28 October verifier increments add forced initial-history, recruiter-review
and candidate-withdrawal history failures through HTTP, rollback assertions and
clean retries (details below). Shortlist/reject failure injection, withdrawal
from other starting states and both requirement/open race orderings remain
distinct coverage limits. A green unit suite alone is not evidence that the
database gate passed.

## CODEX-05 — disposable logical backup/restore rehearsal

The current Phase 5 CI increment requires an opt-in backup/restore rehearsal after
the existing PostgreSQL 18 lifecycle verifier has completed its HTTP work. CI
supplies its own PostgreSQL service container ID and sets
`REQUIRE_BACKUP_RESTORE=1`; local runs without both explicit conditions report
**NOT TESTED** rather than silently passing.

The rehearsal accepts only the parent verifier's random
`hiredflex_verify_<32 hex>` source database, verifies its exact connection
path/current database and a hexadecimal service-container ID, runs custom-format
`pg_dump` and `pg_restore` inside that disposable service, and restores into a
second random `hiredflex_restore_<32 hex>` database. It compares all twelve
public table contents, identity/employer rows, status history, constraints,
indexes, enums, sequences and four migration-journal rows. It then rechecks
normalization, foreign-key rejection and active-application uniqueness, confirms
rejected writes leave snapshots unchanged, and drops only the restore database;
the parent verifier remains responsible for its source database.

The archive remains in memory; no artifact, record contents or credentials are
uploaded. The rehearsal does not establish managed Neon backups/PITR, production
recovery, ACL/ownership restoration, external-store recovery, RPO/RTO, capacity or
launch readiness. See [BACKUP-RESTORE-REHEARSAL.md](BACKUP-RESTORE-REHEARSAL.md).
PR #32 current-main code head
`42eb9c1714eddabf8daa8f9fed8e61d84a892642` passed exact-head CI run
[47616576348](https://github.com/Neo1999-bot/hiredflex-platform/actions/runs/47616576348):
278 tests across 21 files and an explicit PostgreSQL 18
`pg_dump`/`pg_restore` PASS. A later documentation-only commit requires its
own CI; this does not alter the code-head evidence.

## Current release handoff sequence

The following sequence replaces the original Phase 5 deployment checklist, whose
candidate/employer/recruiter screen-building steps were completed in Phase 6.
It is a verification and handoff sequence, not permission to deploy or alter
Production.

1. Review the current-main Phase 5 implementation and exact-head CI evidence.
2. Review the still-open Phase 6 identity/onboarding work in PR #26; do not
   duplicate its provider-boundary or persisted synthetic isolation tests.
3. Identify an explicitly configured disposable Preview, record its deployed SHA
   and confirm it is separate from Production before any test mutation.
4. Execute the independent Candidate, Employer and Recruiter browser journeys
   using synthetic identities, positive and negative access controls, session
   refresh/sign-out checks and documented cleanup.
5. Compare the actual Figma Make flows with the application only when the
   prototype can be inspected. Preserve accepted prototype Stages 1–2 and record
   unknown visual mappings as unverified rather than guessing.
6. Keep Production identity recovery, migrations, restore, deployment and launch
   behind their separate approvals and acceptance evidence.

Vercel supports native Fastify entrypoints and Node.js 24. See
https://vercel.com/docs/frameworks/backend/fastify. The existing entrypoint is
`src/server.ts`. Confirm framework detection in an actual Preview build.
Migrations are a release step, never a per-request operation or a Production
build side effect. Hosting region, database location, connection limits and
backup ownership must be established with the chosen resources.

## Knowledge and business tools

GitHub holds code, CI and versioned technical documents. GitBook can publish the
reviewed technical handbook when a destination organisation and space exist.
Notion holds business milestones and owners; Drive holds member documents; Gmail
handles approved correspondence; Calendar holds agreed meetings; Canva holds
marketing designs. Connecting these personal tools does not integrate them into
the public recruitment application.

## Current access observations

On 3 October 2026, the connected GitBook account returned no organisations, and
the connected Vercel account returned no teams. No GitBook space, Vercel project,
database resource or deployment was created by this increment. These observations
do not prove that a personal Vercel project does not exist.

## HTTP initial-history failure rollback — 26 October 2026

The existing general transaction rollback check did not force a real application
route's history insert to fail. The verifier now creates a dedicated synthetic
vacancy in its random disposable database, installs a temporary BEFORE INSERT
history trigger that raises a deliberate exception and submits through
POST `/candidate/applications`. It requires HTTP 500 with only
INTERNAL_SERVER_ERROR, zero persisted applications for that candidate/vacancy
and zero associated history. A finally block removes the trigger/function;
retry must return 201, exactly one Applied history event and exactly one
application. The probe vacancy is then closed.

This is test-only SQL inside the existing TEST_DATABASE_ADMIN_URL verifier; no
checked-in migration, Production principal or application behavior is changed.
The verifier still creates/drops only its randomly named database and never falls
back to DATABASE_URL. CI run
[40283039445](https://github.com/Neo1999-bot/hiredflex-platform/actions/runs/40283039445)
passed for initial-history revision fdea5e1, including PostgreSQL 18. Later
revisions require fresh CI. This does not prove live Clerk sessions, Production
acceptance, history-failure rollback on every transition/withdrawal or all SQL
interleavings.

## Recruiter-review history failure rollback — 27 October 2026

The same disposable PostgreSQL HTTP workflow forces the assigned recruiter's
POST `/recruiter/applications/:id/review` history insert to fail. It requires a
sanitised HTTP 500, unchanged persisted current_status and updated_at, and an
unchanged candidate-visible application/history response. The temporary
trigger/function is removed in finally. Retrying must reach Reviewing with
exactly the Applied and Reviewing events, with the new event attributed to the
recruiter user and fromStatus Applied; the existing shortlist/withdraw/reapply
checks then continue.

This closes only the Applied → Reviewing failure-path check when this revision's
PostgreSQL CI passes. Shortlist/reject/withdraw failure injection, forced race
orderings, independent live identities and Production acceptance remain separate
evidence gaps. No live database, migration, auth resolver, UI, permission or
application lifecycle was changed.

## Candidate-withdrawal history failure rollback — 28 October 2026

The separate candidate withdrawal transaction has a forced-history-failure
check in the same disposable PostgreSQL verifier. From Shortlisted,
POST `/candidate/applications/:id/withdraw` must return only the sanitised
INTERNAL_SERVER_ERROR response with HTTP 500. Persisted current_status/updated_at
and the candidate-visible application/history must remain unchanged. A duplicate
submission must still return ACTIVE_APPLICATION_EXISTS (409), proving the failed
withdrawal did not free the active application slot.

After finally removes the temporary trigger/function, retry must reach Withdrawn
with exactly one new history event from Shortlisted, attributed to the candidate
user. Reapplication must create a different application ID and preserve the old
withdrawn record and full history. This extends, rather than replaces, the prior
submission/review rollback checks. CI must execute this revision before these new
assertions are treated as verified; PR #15 holds the exact SHA and run evidence.

The previous paragraph's withdrawal coverage limit is superseded only for this
Shortlisted → Withdrawn path. Other starting states, shortlist/reject failure
injection and forced concurrency orderings remain distinct checks. This is
synthetic HTTP/database evidence, not live Clerk, browser/Figma or Production
acceptance. No application behavior, schema/migration, real records or provider
settings were changed.

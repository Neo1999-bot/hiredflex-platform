# Independent Preview identity acceptance — 10 December 2026

## Purpose and safety boundary

This is a test procedure, not a claim that browser acceptance has run. Execute only
against an explicitly configured, disposable Preview with synthetic accounts and
synthetic vacancy/application records. Never point test mutations at Production or a
real candidate account. Do not change Production credentials, provider settings,
database bindings, roles or deployment state as part of this procedure.

Record the exact Preview URL, deployed commit SHA, deployment ID, database target
identifier (not credentials), test date, browser/version and tester. Stop if the
Preview cannot be distinguished from Production or if any real personal data appears.

## Test identities

Create three independent provider identities using the Preview's approved
test-provider process:

- Candidate A — verified primary email, no existing HiredFlex mapping.
- Employer A — verified primary email, mapped only to Company A.
- Recruiter A — verified primary email, mapped only to Company A and explicitly
  assigned to the test vacancy.

Use separate browser profiles/containers, not merely separate tabs. Do not put role
claims in client metadata or request bodies. Record synthetic subject aliases only;
never record tokens, cookies, email addresses or secrets in the evidence log.

## Flow-to-route/API acceptance matrix

### Candidate first sign-in and onboarding

- UI target: `/#workspace`
- API: `POST /auth/onboard`
- Expected: verified primary email creates one Candidate mapping; repeat is
  idempotent; unverified primary refuses; client-supplied role is ignored.
- Evidence: browser steps, HTTP status and persisted synthetic row counts.

### Candidate returning session

- API: `GET /auth/session`
- Expected: session resolves the same persisted user and current role assignments
  after refresh.
- Evidence: before/after refresh and session response with identifiers redacted.

### Candidate profile and skills

- UI targets: `/#profile`, `/#skills`
- APIs: `GET /candidate/profile`, `GET/POST /candidate/skills` and
  `DELETE /candidate/skills/:skillId`.
- Expected: Candidate can access own profile/skills; another Candidate cannot
  read/delete them.
- Evidence: two independent Candidate identities and persisted ownership check.

### Vacancy discovery and application

- APIs: use the existing vacancy search/detail and
  `POST /candidate/applications` routes documented in PHASE-6.md and PHASE-5.md.
- Expected: search remains independent of application state; matching is
  informational; application is a separate explicit action.
- Evidence: vacancy ID, application ID, status/history and search result before
  and after.

### Candidate tracking and withdrawal

- API: candidate application list/detail and
  `POST /candidate/applications/:id/withdraw`.
- Expected: Candidate sees own application/history; withdrawal retains history and
  permits a later distinct reapplication under existing lifecycle rules.
- Evidence: old/new application IDs and event history.

### Employer workspace

- APIs: Employer vacancy/list/detail and applicant-list routes documented in
  PHASE-6.md.
- Expected: Employer sees only Company A vacancies and applicants; cannot access
  Candidate or Recruiter-only actions.
- Evidence: Company A fixture plus a second-company negative control.

### Recruiter workspace

- APIs: Recruiter vacancy and applicant-list routes documented in PHASE-6.md.
- Expected: Recruiter sees only explicitly assigned vacancies within Company A;
  unassigned and foreign-company reads are denied/not found.
- Evidence: assigned, unassigned and foreign-company fixture IDs.

### Cross-role access and account removal

- APIs: `GET /auth/session` plus role-protected Candidate, Employer and Recruiter
  routes.
- Expected: wrong-role requests are denied; suspended account cannot continue;
  removing a persisted role does not grant it back on the next request.
- Evidence: same browser identity before/after controlled test-fixture status/role
  change.

The route names not written literally here must be taken from the current
`docs/PHASE-6.md` and application route registration at the exact tested SHA. Do not
invent a route from a screen label.

## Required execution sequence

1. Verify Preview commit SHA and configuration separation. Capture public readiness
   and root results. A deployment marked READY is not a successful application check.
2. Sign in independently as Candidate A, Employer A and Recruiter A. Confirm each
   provider session is associated with the intended synthetic subject.
3. Exercise onboarding and session refresh. Confirm one persisted user/identity/role
   mapping per identity and no duplicate on retry.
4. Exercise candidate profile/skills and the vacancy-to-application lifecycle.
   Confirm search and matching do not create or mutate applications.
5. Exercise Employer company scope and Recruiter assignment scope with positive and
   negative controls.
6. Exercise wrong-role denial. If account suspension or role removal is tested, do so
   only through a dedicated disposable fixture with a documented restoration/finally
   procedure; never alter a real provider user.
7. Sign out each identity. Confirm protected requests fail after sign-out in the
   browser, then sign in again and confirm expected session restoration. Distinguish
   provider logout from database role removal and token revocation.
8. Inspect browser network/console output for failed requests, leaked provider
   errors, unexpected redirects and stale cached session data.
9. Repeat the critical flows at a narrow mobile viewport and record layout,
   keyboard, focus, labels, validation, loading, empty and error states.
10. Remove only the test records/accounts using the approved disposable Preview
    cleanup procedure. Record cleanup outcome.

## Pass / fail rules

- PASS only when every applicable positive and negative assertion succeeds at the
  recorded exact Preview SHA, with persisted database evidence and browser evidence.
- FAIL when an expected result is violated, a wrong-role/cross-company read succeeds,
  session behavior is inconsistent or test cleanup fails.
- BLOCKED when Preview access, test-provider setup, independent test identities,
  database observation or safe cleanup is unavailable.
- Do not convert a synthetic SQL verifier PASS into a browser/provider PASS.
- Do not convert Preview PASS into Production PASS.

## Evidence record template

- Date / tester: Not run — fill during execution.
- Preview URL / deployment ID: Not run.
- Exact commit SHA: Not run.
- Browser / mobile viewport: Not run.
- Candidate A: Not run.
- Employer A / Company A: Not run.
- Recruiter A / assignment: Not run.
- Positive journey results: Not run.
- Cross-account / cross-company negative results: Not run.
- Sign-out / refresh / session results: Not run.
- Browser console/network findings: Not run.
- Accessibility/mobile findings: Not run.
- Cleanup: Not run.
- Overall status: BLOCKED until an authorised Preview execution is recorded.

## Current evidence boundary

Existing PR #26 contains synthetic normal-JWT and disposable PostgreSQL verification
for Candidate onboarding, persisted account/role denial, and separate synthetic
Employer/Recruiter company/assignment read isolation. Its recorded CI is not a live
Clerk browser journey. Phase 5 contains disposable PostgreSQL application lifecycle
verification. PR #25 records the Production authentication incident and later
names/types-only environment inventory; variable names and deployment READY metadata
do not establish a valid live key pair or working sign-in.

As of this document's creation, no independent three-browser Preview acceptance is
claimed. Figma Make visual inspection is also still unavailable; this procedure does
not claim screen parity. Keep prototype Stages 1–2 unchanged, matching informational,
search independent, and interviews, offers, CV uploads, notifications, billing and
automated screening deferred.

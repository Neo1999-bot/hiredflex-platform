# Independent Preview identity acceptance — 10 December 2026

## Purpose and safety boundary

This is a test procedure, not a claim that browser acceptance has run. Execute only against an explicitly configured, disposable Preview with synthetic accounts and synthetic vacancy/application records. Never point test mutations at Production or a real candidate account. Do not change Production credentials, provider settings, database bindings, roles or deployment state as part of this procedure.

Record the exact Preview URL, deployed commit SHA, deployment ID, database target identifier (not credentials), test date, browser/version and tester. Stop if the Preview cannot be distinguished from Production or if any real personal data appears.

## Test identities

Create three independent provider identities using the Preview's approved test-provider process:

- Candidate A — verified primary email, no existing HiredFlex mapping.
- Employer A — verified primary email, mapped only to Company A.
- Recruiter A — verified primary email, mapped only to Company A and explicitly assigned to the test vacancy.

Use separate browser profiles/containers, not merely separate tabs. Do not put role claims in client metadata or request bodies. Record synthetic subject aliases only; never record tokens, cookies, email addresses or secrets in the evidence log.

## Flow-to-route/API acceptance matrix

| Journey / UI target | API boundary to exercise | Expected result | Evidence required |
| --- | --- | --- | --- |
| Candidate first sign-in / onboarding (/#workspace) | POST /auth/onboard | Verified primary email creates one Candidate mapping; repeat is idempotent; unverified primary refuses; client-supplied role is ignored | Browser steps, HTTP status, persisted synthetic row counts |
| Candidate returning session | GET /auth/session | Session resolves the same persisted user and current role assignments after refresh | Before/after refresh, session response with identifiers redacted |
| Candidate profile and skills (/#profile, /#skills) | GET /candidate/profile, GET/POST /candidate/skills, DELETE /candidate/skills/:skillId | Candidate can access own profile/skills; another candidate cannot read/delete them | Two independent candidate identities and persisted ownership check |
| Vacancy discovery and application | Existing vacancy search/detail and POST /candidate/applications routes documented in PHASE-6.md / PHASE-5.md | Search remains independent of application state; matching is informational; application is a separate explicit action | Vacancy ID, application ID, status/history and search result before/after |
| Candidate tracking / withdrawal | Candidate application list/detail and POST /candidate/applications/:id/withdraw | Candidate sees own application/history; withdrawal retains history and permits a later distinct reapplication under existing lifecycle rules | Old/new application IDs and event history |
| Employer workspace | Employer vacancy/list/detail and applicant-list routes documented in PHASE-6.md | Employer sees only Company A vacancies and applicants; cannot access Candidate or Recruiter-only actions | Company A fixture plus a second-company negative control |
| Recruiter workspace | Recruiter vacancy and applicant-list routes documented in PHASE-6.md | Recruiter sees only explicitly assigned vacancies within Company A; unassigned and foreign-company reads are denied/not found | Assigned, unassigned and foreign-company fixture IDs |
| Cross-role and account removal | GET /auth/session plus role-protected Candidate, Employer and Recruiter routes | Wrong-role requests are denied; suspended account cannot continue; removing a persisted role does not grant it back on next request | Same browser identity before/after controlled test-fixture status/role change |

The route names not written literally in this matrix must be taken from the current docs/PHASE-6.md and application route registration at the exact tested SHA. Do not invent a route from a screen label.

## Required execution sequence

1. Verify Preview commit SHA and configuration separation. Capture public readiness and root results. A deployment marked READY is not a successful application check.
2. Sign in independently as Candidate A, Employer A and Recruiter A. Confirm each provider session is associated with the intended synthetic subject.
3. Exercise onboarding and session refresh. Confirm one persisted user/identity/role mapping per identity and no duplicate on retry.
4. Exercise candidate profile/skills and the vacancy-to-application lifecycle. Confirm search and matching do not create or mutate applications.
5. Exercise Employer company scope and Recruiter assignment scope with positive and negative controls.
6. Exercise wrong-role denial. If account suspension or role removal is tested, do so only through a dedicated disposable fixture with a documented restoration/finally procedure; never alter a real provider user.
7. Sign out each identity. Confirm protected requests fail after sign-out in the browser, then sign in again and confirm expected session restoration. Distinguish provider logout from database role removal and token revocation.
8. Inspect browser network/console output for failed requests, leaked provider errors, unexpected redirects and stale cached session data.
9. Repeat the critical flows at a narrow mobile viewport and record layout, keyboard, focus, labels, validation, loading, empty and error states.
10. Remove only the test records/accounts using the approved disposable Preview cleanup procedure. Record cleanup outcome.

## Pass / fail rules

- PASS only when every applicable positive and negative assertion succeeds at the recorded exact Preview SHA, with persisted database evidence and browser evidence.
- FAIL when an expected result is violated, a wrong-role/cross-company read succeeds, session behavior is inconsistent, or test cleanup fails.
- BLOCKED when Preview access, test-provider setup, independent test identities, database observation or safe cleanup is unavailable.
- Do not convert a synthetic SQL verifier PASS into a browser/provider PASS.
- Do not convert Preview PASS into Production PASS.

## Evidence record template

| Field | Value |
| --- | --- |
| Date / tester | Not run — fill during execution |
| Preview URL / deployment ID | Not run |
| Exact commit SHA | Not run |
| Browser / mobile viewport | Not run |
| Candidate A | Not run |
| Employer A / Company A | Not run |
| Recruiter A / assignment | Not run |
| Positive journey results | Not run |
| Cross-account / cross-company negative results | Not run |
| Sign-out / refresh / session results | Not run |
| Browser console/network findings | Not run |
| Accessibility/mobile findings | Not run |
| Cleanup | Not run |
| Overall status | BLOCKED until an authorised Preview execution is recorded |

## Current evidence boundary

Existing PR #26 contains synthetic normal-JWT and disposable PostgreSQL verification for Candidate onboarding, persisted account/role denial, and separate synthetic Employer/Recruiter company/assignment read isolation. Its recorded CI is not a live Clerk browser journey. Phase 5 contains disposable PostgreSQL application lifecycle verification. PR #25 records the Production authentication incident and later names/types-only environment inventory; variable names and deployment READY metadata do not establish a valid live key pair or working sign-in.

As of this document's creation, no independent three-browser Preview acceptance is claimed. Figma Make visual inspection is also still unavailable; this procedure does not claim screen parity. Keep prototype Stages 1–2 unchanged, matching informational, search independent, and interviews, offers, CV uploads, notifications, billing and automated screening deferred.

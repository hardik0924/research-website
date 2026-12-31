# Research Website — Remaining GitHub Ticket Specifications

> Append this file's contents to the end of `setup.md` or instruct Hermes to read this file if you later commit it separately.
> The first 10 tickets (RP-001–RP-010) already exist. Create only RP-011–RP-120; check existing issues first and do not create duplicates.
> These are backlog specifications, not permission to implement everything immediately. Create the issues, verify them, and then work one ticket at a time.

## Global instructions for Hermes

- Repository: `research-website`.
- Before creating any issue, inspect existing GitHub issues and map the requested RP ID to existing issues. If an RP ID already exists, verify/update it instead of duplicating it.
- Create one GitHub Issue for each ticket below. Use the exact RP ID in the title, for example `RP-011: Create Public Website Information Architecture`.
- Each issue body must include: objective, detailed requirements, acceptance criteria, dependencies, priority, type/module labels, testing expectations, and Definition of Done.
- Preserve the specified dependencies and priorities. If labels are missing, create them when permissions allow; if GitHub Projects is available, add issues to the existing project/backlog.
- Do not claim an issue, label, project, document, or configuration was created unless verified from GitHub.
- Do not expose secrets, use real personal/manuscript data in fixtures, deploy production, purchase services, change DNS, or enable live payments without explicit owner approval.
- Use a single-journal MVP. Multi-journal tenancy is deferred unless the owner approves it as a new requirement.
- Editorial decisions must remain independent of payment. Only verified payment can satisfy a payment prerequisite; payment must never guarantee acceptance.
- Keep reviewer identities and confidential comments private according to the selected peer-review model.
- These issues are not a request to create all application code now. Create the issue backlog first, then report results and recommend the next unblocked ticket.

## Standard Definition of Done (apply to every ticket)

1. Requirements and acceptance criteria are met.
2. Code/configuration/docs are committed in a ticket-linked branch or pull request when implementation is authorized.
3. Relevant automated tests pass; manual checks are recorded when automation is not practical.
4. Authorization, privacy, error and empty states are considered where applicable.
5. Documentation is updated and no secrets or fabricated claims are introduced.
6. The issue is not marked Done or closed until evidence verifies the acceptance criteria.

## Backlog tickets RP-011–RP-120

### RP-011: Create Public Website Information Architecture

- **Priority:** P1
- **Type:** feature
- **Module:** public-site
- **Dependencies:** RP-001, RP-002
- **Objective:** Define the public-facing pages and navigation for the initial single-journal release.
- **Detailed requirements:**
  - Include Home, About, Aims & Scope, Editorial Board, Author Guidelines, Publication Ethics, Peer Review Policy, Publication Charges, Current Issue, Archives, Search, Contact, Privacy Policy and Terms.
  - Mark which pages are static, database-driven, or intentionally deferred.
  - Keep the initial release focused on one journal while documenting a future multi-journal path.
- **Acceptance criteria:**
  - The page inventory and navigation are documented in docs/requirements.md or a linked document.
  - Each page has an audience, purpose, owner/content source and acceptance criteria.
  - No page claims indexing, accreditation, DOI registration or affiliations that have not been verified.
- **Testing expectations:** Unit-test any page-data helpers; review links and page inventory manually.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-012: Define Design System and Responsive UI Rules

- **Priority:** P1
- **Type:** design
- **Module:** public-site
- **Dependencies:** RP-002, RP-010
- **Objective:** Set consistent visual rules before building individual screens.
- **Detailed requirements:**
  - Define typography, spacing, colors, buttons, form fields, tables, alerts, badges, dialogs and loading/empty/error states.
  - Specify mobile-first breakpoints, keyboard focus visibility and contrast requirements.
  - Use accessible, reusable components rather than one-off styles.
- **Acceptance criteria:**
  - A design-system document or component checklist exists.
  - Components have documented variants and interaction states.
  - Responsive and accessibility expectations are explicit.
- **Testing expectations:** Check representative components at mobile, tablet and desktop widths; run accessibility checks.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-013: Build Global Layout and Navigation

- **Priority:** P1
- **Type:** feature
- **Module:** public-site
- **Dependencies:** RP-005, RP-011, RP-012
- **Objective:** Implement the shared public-site shell.
- **Detailed requirements:**
  - Add responsive header, navigation, footer and page container.
  - Use clear links to author guidelines, policies, charges and contact information.
  - Provide accessible mobile navigation and a skip-to-content link.
- **Acceptance criteria:**
  - Shared layout works on mobile and desktop.
  - Navigation links lead to valid routes or clearly marked placeholders.
  - Keyboard users can reach and operate navigation.
- **Testing expectations:** Component tests plus Playwright navigation checks.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-014: Build Home Page

- **Priority:** P1
- **Type:** feature
- **Module:** public-site
- **Dependencies:** RP-013
- **Objective:** Create a truthful landing page that explains the journal and submission path.
- **Detailed requirements:**
  - Show journal name, aims summary, subject scope, submission call-to-action, review process summary and links to policies.
  - Show latest published articles only when real publication data exists.
  - Avoid fake metrics, fabricated editorial members, invented impact factors or false indexing badges.
- **Acceptance criteria:**
  - Home page renders from approved content.
  - Submission and policy links work.
  - Empty latest-articles state is handled without fabricated content.
- **Testing expectations:** Component tests and end-to-end checks for primary links.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-015: Build Journal Information and Aims & Scope Pages

- **Priority:** P1
- **Type:** content
- **Module:** public-site
- **Dependencies:** RP-011, RP-013
- **Objective:** Publish the journal description and scope.
- **Detailed requirements:**
  - Include purpose, accepted subject areas, article types, language, target audience and exclusions.
  - Use editable content rather than hard-coded text where practical.
  - Keep all claims approved by the journal owner/editor.
- **Acceptance criteria:**
  - Aims & Scope is publicly accessible and readable on mobile.
  - Content can be updated without changing unrelated UI.
  - No unsupported claims are present.
- **Testing expectations:** Route tests and content review checklist.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-016: Build Editorial Board Page

- **Priority:** P1
- **Type:** content
- **Module:** public-site
- **Dependencies:** RP-011, RP-013
- **Objective:** Display verified editorial-board information.
- **Detailed requirements:**
  - Support name, role, affiliation, public biography and optional public profile link.
  - Only publish information approved for public display.
  - Provide a clear empty state until real members are entered.
- **Acceptance criteria:**
  - Only approved records appear publicly.
  - Private contact details are never exposed.
  - Empty and populated states are tested.
- **Testing expectations:** Access/data projection tests and route tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-017: Build Author Guidelines Page

- **Priority:** P1
- **Type:** content
- **Module:** public-site
- **Dependencies:** RP-011, RP-013
- **Objective:** Explain submission expectations before an author starts.
- **Detailed requirements:**
  - Document eligible article types, formatting, file types/size, authorship, references, declarations, anonymisation rules and revision process.
  - Align instructions with the actual submission form and review model.
  - Explain that submission does not guarantee acceptance.
- **Acceptance criteria:**
  - Guidelines are publicly accessible.
  - Rules match implemented validations or clearly identify any rule not yet enforced.
  - Acceptance is never described as guaranteed.
- **Testing expectations:** Content checklist and tests for any linked downloadable template.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-018: Publish Ethics, Peer Review and Corrections Policies

- **Priority:** P1
- **Type:** policy
- **Module:** public-site
- **Dependencies:** RP-001, RP-011
- **Objective:** Document ethical and editorial policies before accepting live submissions.
- **Detailed requirements:**
  - Cover peer-review model, conflicts of interest, plagiarism/similarity handling, authorship, research ethics, corrections, retractions, complaints and appeals.
  - Define who decides each case and how records are retained.
  - Do not claim compliance with an external code or index unless verified and approved.
- **Acceptance criteria:**
  - Policies are published and versioned.
  - Policy owners and effective dates are recorded.
  - Workflow requirements are consistent with the policies.
- **Testing expectations:** Editorial review against a policy checklist; route tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-019: Publish Publication Charges, Refund and Waiver Policy

- **Priority:** P1
- **Type:** policy
- **Module:** public-site
- **Dependencies:** RP-001, RP-011
- **Objective:** Make all applicable charges and payment rules transparent.
- **Detailed requirements:**
  - State charge amount/currency, what triggers the charge, what it covers, taxes if applicable, refund conditions, waiver process and payment support contact.
  - State clearly that payment does not influence editorial decisions and is requested only after acceptance.
  - Do not invent a fee amount; use an explicit pending-approval marker until the owner confirms it.
- **Acceptance criteria:**
  - Charges and refund policy are public before submissions open.
  - No payment is requested before acceptance in the intended workflow.
  - Unknown fee values are flagged for owner approval, not fabricated.
- **Testing expectations:** Policy checklist and tests that payment eligibility requires an accepted decision.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-020: Build Contact and Support Page

- **Priority:** P2
- **Type:** feature
- **Module:** public-site
- **Dependencies:** RP-011, RP-013
- **Objective:** Provide a reliable contact route for authors and readers.
- **Detailed requirements:**
  - Show approved contact email/address and expected response guidance if confirmed.
  - Provide a validated contact form only if a server-side delivery path is configured.
  - Rate-limit and protect any public form against spam.
- **Acceptance criteria:**
  - Contact details are configurable and verified.
  - Form errors and success states are accessible.
  - No secrets or internal staff-only details are displayed.
- **Testing expectations:** Form validation tests and spam/rate-limit tests where applicable.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-021: Add Public Search and Article Filters

- **Priority:** P2
- **Type:** feature
- **Module:** public-site
- **Dependencies:** RP-050, RP-051
- **Objective:** Allow readers to find published articles.
- **Detailed requirements:**
  - Search title, abstract, author names and keywords for published records only.
  - Support useful filters such as year, issue and article type where available.
  - Never include drafts, rejected manuscripts, reviews or private author data in public search.
- **Acceptance criteria:**
  - Search results contain published records only.
  - No-result and invalid-query states work.
  - Search query handling is parameterized and validated.
- **Testing expectations:** Search unit/integration tests and privacy regression tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-022: Build Current Issue and Archive Pages

- **Priority:** P2
- **Type:** feature
- **Module:** public-site
- **Dependencies:** RP-050, RP-051
- **Objective:** Present issues and article lists clearly.
- **Detailed requirements:**
  - Support issue title/number, publication date, volume/year if used, editorial note and ordered articles.
  - Handle a journal with no published issue yet.
  - Show only records with publication status and publication date set.
- **Acceptance criteria:**
  - Issue and archive pages work for empty and populated datasets.
  - Article links resolve to published article pages only.
  - Sort order is deterministic.
- **Testing expectations:** Route tests and publication visibility tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-023: Add SEO Metadata, Sitemap and Robots Rules

- **Priority:** P2
- **Type:** quality
- **Module:** public-site
- **Dependencies:** RP-014, RP-050, RP-051
- **Objective:** Make public pages discoverable without exposing private routes.
- **Detailed requirements:**
  - Add page titles, descriptions, canonical URLs, Open Graph metadata and sitemap generation.
  - Include only public pages and published articles in sitemap.
  - Prevent indexing of dashboards, private files and authenticated routes.
- **Acceptance criteria:**
  - Metadata is unique and valid for key public routes.
  - Sitemap contains only intended public URLs.
  - Robots settings do not replace authorization controls.
- **Testing expectations:** Automated sitemap/metadata checks and route privacy tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-024: Add Accessibility and Responsive Design Audit

- **Priority:** P1
- **Type:** quality
- **Module:** public-site
- **Dependencies:** RP-012, RP-013
- **Objective:** Verify the public experience is usable across devices and assistive technologies.
- **Detailed requirements:**
  - Audit keyboard navigation, focus, labels, contrast, headings, error announcements and mobile overflow.
  - Fix high-impact issues in shared components.
  - Document any remaining known accessibility limitations.
- **Acceptance criteria:**
  - No known critical keyboard or form-label blockers remain.
  - Key pages pass automated accessibility checks with manual keyboard review.
  - Findings and fixes are recorded.
- **Testing expectations:** Automated accessibility tests plus manual review on representative pages.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-025: Create Core Database Models and Initial Migration

- **Priority:** P1
- **Type:** feature
- **Module:** database
- **Dependencies:** RP-003, RP-006
- **Objective:** Implement only the agreed foundational schema using Prisma.
- **Detailed requirements:**
  - Create core user/profile/role and journal configuration models first.
  - Use appropriate primary keys, foreign keys, unique constraints, timestamps and indexes.
  - Do not add speculative fields without documenting their purpose.
- **Acceptance criteria:**
  - Migration runs on a clean development database.
  - Schema matches the approved design document.
  - Migration and generated client are committed; secrets are not.
- **Testing expectations:** Prisma validation, migration reset on disposable DB and model tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-026: Add Database Seed and Local Development Data

- **Priority:** P2
- **Type:** developer-experience
- **Module:** database
- **Dependencies:** RP-025
- **Objective:** Make local development repeatable.
- **Detailed requirements:**
  - Provide safe seed data for a development journal, test accounts/roles and sample content clearly marked as fictional.
  - Prevent seed commands from creating default production credentials.
  - Document how to reset and seed a local database.
- **Acceptance criteria:**
  - Fresh local setup can be seeded predictably.
  - Seed operation is idempotent or safely repeatable.
  - No real author/reviewer data or production secrets are included.
- **Testing expectations:** Seed integration test and repeat-run test.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-027: Implement User Registration and Login UI

- **Priority:** P1
- **Type:** feature
- **Module:** auth
- **Dependencies:** RP-007, RP-013
- **Objective:** Provide clear authentication screens integrated with the selected auth provider.
- **Detailed requirements:**
  - Build registration, login and logout screens with server-side validation.
  - Show safe, non-enumerating errors where relevant and preserve intended redirect safely.
  - Do not build a second auth system if the selected provider already supplies these flows.
- **Acceptance criteria:**
  - Valid users can register/login/logout through the chosen provider.
  - Invalid input produces accessible errors.
  - Open redirects and duplicate auth paths are prevented.
- **Testing expectations:** Auth integration tests and Playwright happy/error paths.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-028: Implement Email Verification and Password Recovery

- **Priority:** P1
- **Type:** feature
- **Module:** auth
- **Dependencies:** RP-007, RP-027
- **Objective:** Secure account verification and recovery.
- **Detailed requirements:**
  - Use expiring, single-use verification/recovery links from the selected auth provider or trusted service.
  - Avoid revealing whether an email exists.
  - Rate-limit requests and configure sender/domain via environment variables.
- **Acceptance criteria:**
  - Tokens expire and cannot be reused.
  - Responses do not expose account existence.
  - Email delivery configuration is documented without committing secrets.
- **Testing expectations:** Token lifecycle tests and email-flow integration tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-029: Implement Session and Account Security Controls

- **Priority:** P1
- **Type:** security
- **Module:** auth
- **Dependencies:** RP-007, RP-027
- **Objective:** Harden authentication session handling.
- **Detailed requirements:**
  - Use secure cookie/session settings appropriate to production HTTPS.
  - Support logout/session invalidation and reasonable session expiry.
  - Document account lockout/rate-limit decisions and avoid leaking tokens in logs.
- **Acceptance criteria:**
  - Session settings are secure in production configuration.
  - Logout invalidates the relevant session.
  - Tokens and credentials are redacted from logs.
- **Testing expectations:** Session integration tests and security configuration review.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-030: Implement Server-Side Role and Permission Guards

- **Priority:** P1
- **Type:** security
- **Module:** auth
- **Dependencies:** RP-008, RP-025
- **Objective:** Enforce authorization on server operations, not only in the UI.
- **Detailed requirements:**
  - Define centralized role/permission checks for author, reviewer, editor and administrator.
  - Deny by default and verify resource ownership/assignment on each protected operation.
  - Prevent self-elevation and unauthorized role changes.
- **Acceptance criteria:**
  - Protected API/server actions reject unauthorized users.
  - UI hiding is not the only authorization layer.
  - Tests cover role matrix and direct URL/API attempts.
- **Testing expectations:** Permission matrix integration tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-031: Build User Profile and Account Settings

- **Priority:** P2
- **Type:** feature
- **Module:** auth
- **Dependencies:** RP-027, RP-025
- **Objective:** Allow users to maintain basic account/profile information.
- **Detailed requirements:**
  - Support approved profile fields such as display name, affiliation and contact preferences.
  - Validate and limit changes to email/identity fields through the auth provider.
  - Keep sensitive account fields private by default.
- **Acceptance criteria:**
  - Users can update permitted fields only.
  - Profile data is validated and safely displayed.
  - One user cannot edit another user's profile.
- **Testing expectations:** Profile CRUD and authorization tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-032: Implement Administrator User and Role Management

- **Priority:** P2
- **Type:** feature
- **Module:** admin
- **Dependencies:** RP-030, RP-031
- **Objective:** Let authorized administrators manage accounts and role assignments safely.
- **Detailed requirements:**
  - Support search, view, activate/deactivate where approved, and role assignment.
  - Require server-side administrator permission and record role changes in audit logs.
  - Prevent removing the last effective administrator without a recovery path.
- **Acceptance criteria:**
  - Only administrators can change roles.
  - Role changes create audit records.
  - Last-admin protection and invalid transitions are tested.
- **Testing expectations:** Role-management integration and audit tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-033: Design and Implement New Submission Form

- **Priority:** P1
- **Type:** feature
- **Module:** submission
- **Dependencies:** RP-009, RP-025, RP-030
- **Objective:** Allow an author to submit manuscript metadata.
- **Detailed requirements:**
  - Capture title, abstract, keywords, article type, subject category, author list/order/corresponding author and required declarations.
  - Validate lengths, required fields and allowed values on the server.
  - Support saving a draft if the approved workflow allows it.
- **Acceptance criteria:**
  - Valid submission metadata is saved to the authenticated author.
  - Server rejects invalid or unauthorized input.
  - Accessible field-level errors and draft state are handled.
- **Testing expectations:** Form validation, API integration and authorization tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-034: Implement Author and Co-author Metadata

- **Priority:** P1
- **Type:** feature
- **Module:** submission
- **Dependencies:** RP-033
- **Objective:** Represent authorship accurately and consistently.
- **Detailed requirements:**
  - Support multiple authors with ordering, affiliation and corresponding-author designation.
  - Validate that each submission has the required corresponding author.
  - Define whether co-authors need accounts/consent and implement only the approved policy.
- **Acceptance criteria:**
  - Author order persists after editing.
  - Only one corresponding author is allowed unless requirements explicitly differ.
  - Co-author information is not exposed to unauthorized users.
- **Testing expectations:** Schema constraints and author-list tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-035: Implement Secure Manuscript File Upload

- **Priority:** P1
- **Type:** security
- **Module:** submission
- **Dependencies:** RP-033, RP-040
- **Objective:** Upload manuscript files safely to private storage.
- **Detailed requirements:**
  - Enforce allowed extensions, MIME/content checks, maximum file size and generated storage keys.
  - Store files outside public web roots and use short-lived authorized download links.
  - Reject executable/unexpected files and avoid trusting client-provided filenames.
- **Acceptance criteria:**
  - Files are private by default.
  - Invalid types and oversize files are rejected server-side.
  - Only authorized users can download the file.
- **Testing expectations:** Upload integration tests, access-control tests and malicious-file validation tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-036: Implement Draft Saving and Submission Validation

- **Priority:** P1
- **Type:** feature
- **Module:** submission
- **Dependencies:** RP-033, RP-035
- **Objective:** Allow authors to save incomplete work and submit only when requirements are met.
- **Detailed requirements:**
  - Distinguish draft from formally submitted state.
  - Validate required metadata, manuscript file and declarations at submit time.
  - Prevent double-submit and record the submission timestamp.
- **Acceptance criteria:**
  - Drafts can be reopened by their owner.
  - Incomplete submissions cannot enter review.
  - Repeated submit requests do not create duplicate submissions.
- **Testing expectations:** State-transition and duplicate-request tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-037: Implement Submission Status and Author Dashboard

- **Priority:** P1
- **Type:** feature
- **Module:** submission
- **Dependencies:** RP-033, RP-030
- **Objective:** Show authors their own submissions and current status.
- **Detailed requirements:**
  - Display title, submission identifier, submitted date, current status and action required.
  - Use clear status definitions and avoid exposing confidential reviewer identity/comments.
  - Provide empty, loading and error states.
- **Acceptance criteria:**
  - Author sees only their own authorized submissions.
  - Status matches persisted workflow state.
  - Private review information is not present in responses.
- **Testing expectations:** Dashboard integration and cross-user privacy tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-038: Implement Manuscript Version History

- **Priority:** P1
- **Type:** feature
- **Module:** submission
- **Dependencies:** RP-035, RP-036
- **Objective:** Preserve each manuscript version throughout review and revision.
- **Detailed requirements:**
  - Store immutable file/version records with uploader, timestamp and reason.
  - Never overwrite an older submitted version.
  - Make the current version explicit and restrict access by role and assignment.
- **Acceptance criteria:**
  - New uploads create new versions.
  - Prior versions remain retrievable to authorized roles.
  - Version metadata is audited and protected.
- **Testing expectations:** Version lifecycle and authorization tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-039: Implement Submission Withdrawal Request

- **Priority:** P2
- **Type:** feature
- **Module:** submission
- **Dependencies:** RP-037
- **Objective:** Let an author request withdrawal without deleting the editorial record.
- **Detailed requirements:**
  - Allow a withdrawal request and reason while following the policy for already-published work.
  - Require editorial action/confirmation rather than silently deleting records.
  - Retain audit history and prevent new review actions once withdrawal is approved.
- **Acceptance criteria:**
  - Withdrawal requests are recorded and visible to authorized editors.
  - Approved withdrawal changes state according to documented rules.
  - History and files are retained according to the retention policy.
- **Testing expectations:** Workflow transition and audit tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-040: Configure Private Object Storage and File Access

- **Priority:** P1
- **Type:** infrastructure
- **Module:** storage
- **Dependencies:** RP-002, RP-010
- **Objective:** Choose and configure a private object-storage service for manuscripts and production files.
- **Detailed requirements:**
  - Document provider, bucket/container policy, encryption, lifecycle and backup expectations.
  - Use server-side authorization and short-lived signed URLs where suitable.
  - Keep provider keys in environment secrets.
- **Acceptance criteria:**
  - Buckets/containers are not publicly readable.
  - Local/staging setup instructions are documented.
  - Unauthorized file access is denied.
- **Testing expectations:** Storage integration tests and manual policy verification.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-041: Add File Replacement and Revision Upload Rules

- **Priority:** P1
- **Type:** feature
- **Module:** submission
- **Dependencies:** RP-038
- **Objective:** Handle revised manuscripts without losing previous versions.
- **Detailed requirements:**
  - Allow a revision upload only when the workflow requests revision.
  - Associate the version with the relevant revision round and decision.
  - Validate the file and preserve old version access for authorized editors/reviewers.
- **Acceptance criteria:**
  - Revision upload is unavailable in unrelated statuses.
  - New revision is stored as a new immutable version.
  - Revision round/version references are correct.
- **Testing expectations:** Revision workflow integration tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-042: Implement Submission Metadata Export for Editors

- **Priority:** P3
- **Type:** feature
- **Module:** submission
- **Dependencies:** RP-037, RP-030
- **Objective:** Allow authorized editorial users to export operational submission metadata.
- **Detailed requirements:**
  - Export approved fields only in CSV format.
  - Exclude passwords, tokens, private reviewer comments and unnecessary personal data.
  - Authorize exports and record export events where required.
- **Acceptance criteria:**
  - Export respects filters and permissions.
  - CSV values are safely escaped to reduce spreadsheet formula injection.
  - No confidential fields are included.
- **Testing expectations:** CSV export tests and authorization tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-043: Build Editor Submission Queue

- **Priority:** P1
- **Type:** feature
- **Module:** editorial
- **Dependencies:** RP-037, RP-030
- **Objective:** Give editors a queue of submissions requiring editorial action.
- **Detailed requirements:**
  - Show status, submission ID, title, received date and assigned editor where permitted.
  - Support filtering/sorting by status and date.
  - Limit records to the editor's authorized journal/assignment scope.
- **Acceptance criteria:**
  - Queue displays only permitted records.
  - Filters and sorting work predictably.
  - Empty and error states are present.
- **Testing expectations:** Queue query integration and role-scope tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-044: Implement Editor Assignment and Reassignment

- **Priority:** P1
- **Type:** feature
- **Module:** editorial
- **Dependencies:** RP-043
- **Objective:** Assign a submission to an authorized handling editor.
- **Detailed requirements:**
  - Allow assignment/reassignment with a reason where appropriate.
  - Prevent unauthorized users from assigning themselves editor privileges.
  - Record assignment history and notify relevant parties if notifications are available.
- **Acceptance criteria:**
  - Only authorized editors/admins can change assignment.
  - History is preserved.
  - Assignment scope is validated server-side.
- **Testing expectations:** Permission, history and assignment tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-045: Implement Reviewer Directory and Eligibility

- **Priority:** P1
- **Type:** feature
- **Module:** editorial
- **Dependencies:** RP-030, RP-031
- **Objective:** Maintain reviewer profiles and determine who can be invited.
- **Detailed requirements:**
  - Support expertise/keywords, affiliation and availability fields approved by policy.
  - Allow reviewer activation/deactivation and conflict declarations.
  - Do not expose private reviewer data publicly.
- **Acceptance criteria:**
  - Only authorized editorial users can browse private reviewer directory.
  - Inactive or conflicted reviewers cannot be assigned without an explicit override policy.
  - Changes are auditable.
- **Testing expectations:** Reviewer eligibility and privacy tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-046: Implement Reviewer Invitation and Response

- **Priority:** P1
- **Type:** feature
- **Module:** review
- **Dependencies:** RP-044, RP-045, RP-060
- **Objective:** Invite reviewers and record accept/decline responses.
- **Detailed requirements:**
  - Use expiring, single-use invitation links or authenticated reviewer actions.
  - Show only minimum necessary manuscript metadata before acceptance, according to the review model.
  - Handle expired, declined, accepted and duplicate responses safely.
- **Acceptance criteria:**
  - Only the intended reviewer can respond.
  - Invitation tokens expire and cannot be reused.
  - Reviewer response is recorded with timestamp.
- **Testing expectations:** Invitation lifecycle and access tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-047: Implement Reviewer Assignment and Conflict Checks

- **Priority:** P1
- **Type:** security
- **Module:** review
- **Dependencies:** RP-045, RP-046
- **Objective:** Assign eligible reviewers while checking conflicts and workload.
- **Detailed requirements:**
  - Record assignment, due date, invitation state and conflict declarations.
  - Block known conflicts by default and document any authorized override.
  - Prevent reviewer access before valid assignment/acceptance according to policy.
- **Acceptance criteria:**
  - Conflicted reviewers cannot proceed under normal workflow.
  - Only assigned reviewers can access the assigned manuscript.
  - Assignment and override actions are audited.
- **Testing expectations:** Conflict-rule and authorization tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-048: Build Reviewer Dashboard and Assigned Manuscript View

- **Priority:** P1
- **Type:** feature
- **Module:** review
- **Dependencies:** RP-046, RP-047
- **Objective:** Provide reviewers a secure view of their assignments.
- **Detailed requirements:**
  - Show assigned manuscripts, deadlines, response state and review status.
  - Reveal author identity only if the configured review model permits it.
  - Do not expose other reviewers' identities or reviews unless explicitly allowed.
- **Acceptance criteria:**
  - Reviewer sees only their assignments.
  - Anonymity rules are enforced in server responses and UI.
  - Expired or revoked assignments cannot access files.
- **Testing expectations:** Cross-reviewer privacy and access tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-049: Implement Structured Review Form

- **Priority:** P1
- **Type:** feature
- **Module:** review
- **Dependencies:** RP-048
- **Objective:** Collect consistent reviewer feedback.
- **Detailed requirements:**
  - Support configurable rating/questions, confidential comments to editor, comments to author and recommendation.
  - Validate required fields and prevent author-facing comments from containing confidential fields by accidental mapping.
  - Allow saving draft before final submission if policy approves.
- **Acceptance criteria:**
  - Review form validates required responses.
  - Confidential and author-facing comments are stored separately.
  - Reviewer can submit only for a valid assignment.
- **Testing expectations:** Review form and field-separation tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-050: Implement Review Submission and Locking

- **Priority:** P1
- **Type:** feature
- **Module:** review
- **Dependencies:** RP-049
- **Objective:** Finalize a reviewer report safely.
- **Detailed requirements:**
  - Allow final submission once per review round unless editor explicitly reopens it.
  - Record final timestamp and immutable submitted snapshot.
  - Prevent accidental duplicate submissions and unauthorized post-submit edits.
- **Acceptance criteria:**
  - Submitted review is locked by default.
  - Reopen action requires editor permission and audit record.
  - Duplicate submissions are idempotently handled.
- **Testing expectations:** Review state-machine and concurrency tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-051: Implement Editorial Decision Workflow

- **Priority:** P1
- **Type:** feature
- **Module:** editorial
- **Dependencies:** RP-050, RP-043
- **Objective:** Allow editors to record decisions based on the available evidence.
- **Detailed requirements:**
  - Support reject, request revision, accept and any agreed initial-screening decision.
  - Require decision reason and select which comments are shared with authors.
  - Enforce permitted state transitions and separate editorial decision from payment.
- **Acceptance criteria:**
  - Only authorized handling editors can decide.
  - Decision history is immutable/audited.
  - Payment state cannot automatically change an editorial decision.
- **Testing expectations:** Decision transition, permission and audit tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-052: Implement Revision Round Management

- **Priority:** P1
- **Type:** feature
- **Module:** editorial
- **Dependencies:** RP-041, RP-051
- **Objective:** Manage revision requests and resubmissions across rounds.
- **Detailed requirements:**
  - Link each revision request to a decision and deadline if used.
  - Track revision round number and reviewer/editor follow-up.
  - Prevent a revision upload from being treated as acceptance.
- **Acceptance criteria:**
  - Revision rounds are numbered and linked correctly.
  - Only eligible submissions can be revised.
  - The editor can compare current and prior versions.
- **Testing expectations:** Revision-round lifecycle tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-053: Implement Review Due Dates and Reminders

- **Priority:** P2
- **Type:** feature
- **Module:** review
- **Dependencies:** RP-047, RP-060
- **Objective:** Track reviewer deadlines and identify overdue reviews.
- **Detailed requirements:**
  - Support due dates and overdue status.
  - Provide a configurable reminder schedule with rate limits.
  - Do not send duplicate reminders for the same event/window.
- **Acceptance criteria:**
  - Due dates display in the correct timezone policy.
  - Overdue assignments are identifiable.
  - Reminder scheduling is idempotent.
- **Testing expectations:** Date-boundary and reminder deduplication tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-054: Implement Editor Decision Letter Templates

- **Priority:** P2
- **Type:** feature
- **Module:** editorial
- **Dependencies:** RP-051, RP-060
- **Objective:** Generate consistent decision communications.
- **Detailed requirements:**
  - Provide templates for reject, revision, accept and screening outcomes.
  - Include approved author-facing comments and exclude confidential editor/reviewer notes.
  - Allow editor review before dispatch.
- **Acceptance criteria:**
  - Correct template matches the decision.
  - Confidential fields cannot appear in author letters.
  - Preview and send actions are distinct.
- **Testing expectations:** Template rendering and confidential-data leakage tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-055: Implement Reviewer Recommendation Aggregation View

- **Priority:** P2
- **Type:** feature
- **Module:** editorial
- **Dependencies:** RP-050, RP-043
- **Objective:** Help editors review reports without automating the final decision.
- **Detailed requirements:**
  - Display each submitted review, recommendation and relevant comments to authorized editors.
  - Flag missing reports and conflicts without calculating an automatic acceptance decision.
  - Preserve individual reviewer reports.
- **Acceptance criteria:**
  - Only authorized editors see reports.
  - The system does not auto-accept/reject from a score alone.
  - Missing-review states are clear.
- **Testing expectations:** Aggregation view and authorization tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-056: Implement Editorial Audit Trail

- **Priority:** P1
- **Type:** security
- **Module:** audit
- **Dependencies:** RP-044, RP-051
- **Objective:** Record significant editorial actions for accountability.
- **Detailed requirements:**
  - Record actor, action, target, timestamp, safe metadata and reason where applicable.
  - Include assignment, invitation, review reopen, decision, withdrawal and role changes.
  - Prevent ordinary users from modifying/deleting audit records.
- **Acceptance criteria:**
  - Required actions create audit records.
  - Secrets and unnecessary manuscript content are not copied into logs.
  - Audit access is restricted.
- **Testing expectations:** Audit event integration tests and tamper-resistance review.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-057: Implement Double-Blind Review Anonymisation Rules

- **Priority:** P1
- **Type:** security
- **Module:** review
- **Dependencies:** RP-018, RP-035
- **Objective:** Protect identities when double-blind review is selected.
- **Detailed requirements:**
  - Document metadata stripping requirements and what authors must anonymise in manuscript text.
  - Remove or warn about common file metadata where technically feasible.
  - Do not promise perfect anonymisation; clearly communicate limitations.
- **Acceptance criteria:**
  - Reviewer download path follows the configured review model.
  - File metadata handling is tested for supported formats.
  - Author guidelines explain remaining anonymisation responsibilities.
- **Testing expectations:** Fixture-file metadata tests and manual document inspection.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-058: Implement Editorial Reopen and Appeal Process

- **Priority:** P2
- **Type:** feature
- **Module:** editorial
- **Dependencies:** RP-018, RP-051, RP-056
- **Objective:** Support documented appeals and exceptional reopened decisions.
- **Detailed requirements:**
  - Record appeal request, reason, assigned decision-maker and outcome.
  - Separate an appeal record from silently overwriting the original decision.
  - Restrict appeal handling to authorized editors/admins.
- **Acceptance criteria:**
  - Original decision remains visible in history.
  - Appeal has its own status and outcome.
  - All changes are auditable.
- **Testing expectations:** Appeal workflow and permission tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-059: Build Editorial Workload and Status Overview

- **Priority:** P3
- **Type:** feature
- **Module:** editorial
- **Dependencies:** RP-043, RP-053
- **Objective:** Provide a lightweight operational overview for editors.
- **Detailed requirements:**
  - Show counts by status, overdue reviews and items awaiting decisions.
  - Use authorized journal scope and avoid public exposure.
  - Treat metrics as operational counts, not quality or impact claims.
- **Acceptance criteria:**
  - Counts reconcile with underlying records.
  - Access is restricted to authorized roles.
  - Empty data is handled.
- **Testing expectations:** Aggregation query tests and role tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-060: Create Notification Service and Email Templates

- **Priority:** P1
- **Type:** infrastructure
- **Module:** notifications
- **Dependencies:** RP-002, RP-010
- **Objective:** Create a reusable notification layer for workflow events.
- **Detailed requirements:**
  - Choose/configure an email provider and store credentials only in environment secrets.
  - Create accessible templates with safe escaping and consistent sender identity.
  - Separate event creation from sending so transient failures can be retried.
- **Acceptance criteria:**
  - A test email can be sent in non-production configuration.
  - Provider errors are logged safely.
  - Email content does not leak confidential review information.
- **Testing expectations:** Template tests, provider mock tests and failure-path tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-061: Notify Authors of Submission Receipt and Status Changes

- **Priority:** P1
- **Type:** feature
- **Module:** notifications
- **Dependencies:** RP-036, RP-060
- **Objective:** Send authors useful messages when submission milestones occur.
- **Detailed requirements:**
  - Notify on successful submission, revision request, decision and withdrawal outcome as applicable.
  - Include safe submission reference and dashboard link.
  - Do not send duplicate notifications for retried events.
- **Acceptance criteria:**
  - Expected events create one logical notification.
  - Messages match actual persisted status.
  - Confidential notes are excluded.
- **Testing expectations:** Event-to-email integration tests and idempotency tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-062: Notify Reviewers of Invitations and Deadlines

- **Priority:** P1
- **Type:** feature
- **Module:** notifications
- **Dependencies:** RP-046, RP-053, RP-060
- **Objective:** Send reviewer invitation and deadline communications.
- **Detailed requirements:**
  - Include expiry, due date and secure action link.
  - Avoid exposing manuscript files through permanent public links.
  - Handle delivery failures and expired links safely.
- **Acceptance criteria:**
  - Invitation messages are sent only to intended recipients.
  - Action links expire and are single-use or authenticated.
  - Retry behavior avoids duplicate logical invites.
- **Testing expectations:** Email integration tests and invitation security tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-063: Add In-App Notifications

- **Priority:** P2
- **Type:** feature
- **Module:** notifications
- **Dependencies:** RP-060, RP-027
- **Objective:** Provide a notification center for authenticated users.
- **Detailed requirements:**
  - Store notification type, recipient, safe message, link, read state and timestamp.
  - Support mark-as-read and unread count.
  - Enforce recipient ownership on every operation.
- **Acceptance criteria:**
  - Users see only their notifications.
  - Read/unread state persists.
  - Links do not bypass authorization.
- **Testing expectations:** Notification CRUD and cross-user tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-064: Implement Reliable Background Jobs and Retry Policy

- **Priority:** P2
- **Type:** infrastructure
- **Module:** notifications
- **Dependencies:** RP-060
- **Objective:** Handle email and scheduled tasks without blocking user requests.
- **Detailed requirements:**
  - Choose a job mechanism appropriate to hosting constraints; avoid unnecessary infrastructure.
  - Define retry limits, backoff, dead-letter/failed state and monitoring.
  - Make jobs idempotent and document how to inspect/retry failures.
- **Acceptance criteria:**
  - Transient failures can be retried safely.
  - Permanent failures are observable.
  - Duplicate job execution does not duplicate business actions.
- **Testing expectations:** Job retry, idempotency and failure tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-065: Define Payment Provider and Payment State Model

- **Priority:** P1
- **Type:** research
- **Module:** payments
- **Dependencies:** RP-019, RP-002
- **Objective:** Choose a supported payment gateway and document payment states before integration.
- **Detailed requirements:**
  - Compare Razorpay/Cashfree availability, fees, settlement, refund support and webhook requirements for the journal's business entity.
  - Define pending, successful, failed, refunded and partially refunded states as needed.
  - Do not store card numbers, CVV or payment credentials.
- **Acceptance criteria:**
  - Provider decision and rationale are documented.
  - State transitions and refund policy match published policy.
  - Production credentials are not required for local tests.
- **Testing expectations:** Review state diagram and gateway sandbox feasibility.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-066: Create Payment Record and Invoice Metadata Models

- **Priority:** P1
- **Type:** feature
- **Module:** payments
- **Dependencies:** RP-025, RP-065
- **Objective:** Store payment references and business metadata without sensitive card data.
- **Detailed requirements:**
  - Associate charge with accepted submission and configured amount/currency.
  - Store provider order/payment IDs, state, timestamps and invoice reference.
  - Enforce unique provider event/transaction identifiers where appropriate.
- **Acceptance criteria:**
  - Schema constraints prevent duplicate provider transaction records.
  - Only eligible accepted submissions can have a payable charge.
  - No card data or secret values are stored.
- **Testing expectations:** Migration tests and payment model constraints.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-067: Implement Author Payment Eligibility and Checkout UI

- **Priority:** P1
- **Type:** feature
- **Module:** payments
- **Dependencies:** RP-066, RP-051, RP-030
- **Objective:** Show checkout only after an authorized acceptance decision.
- **Detailed requirements:**
  - Verify acceptance on the server before creating checkout.
  - Show approved fee, currency, policy links and submission reference.
  - Never change editorial decisions based on payment success or failure.
- **Acceptance criteria:**
  - Rejected, pending and revision-requested papers cannot initiate publication checkout.
  - Fee amount is sourced from approved configuration.
  - Checkout creation is server-authorized.
- **Testing expectations:** Eligibility integration tests and negative status tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-068: Integrate Payment Gateway Sandbox Checkout

- **Priority:** P1
- **Type:** feature
- **Module:** payments
- **Dependencies:** RP-065, RP-067
- **Objective:** Integrate the chosen gateway in sandbox/test mode.
- **Detailed requirements:**
  - Create checkout/order server-side and verify amount/currency.
  - Handle cancel, failure and return URLs without treating browser redirects as proof of payment.
  - Keep gateway secrets server-side.
- **Acceptance criteria:**
  - Sandbox successful/failed/cancelled flows work.
  - Client cannot alter amount or submission eligibility.
  - No production payment is enabled by default.
- **Testing expectations:** Gateway sandbox tests and tampering tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-069: Verify Payment Webhooks and Idempotency

- **Priority:** P1
- **Type:** security
- **Module:** payments
- **Dependencies:** RP-068
- **Objective:** Treat verified provider webhooks as the authoritative payment signal.
- **Detailed requirements:**
  - Verify webhook signature using raw request body and provider guidance.
  - Deduplicate event IDs and handle retries/out-of-order events safely.
  - Update payment state transactionally and never trust a client success page alone.
- **Acceptance criteria:**
  - Invalid signatures are rejected.
  - Duplicate events do not double-record payment.
  - Webhook processing is observable and safe to retry.
- **Testing expectations:** Webhook signature, replay and concurrency tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-070: Generate Payment Receipt and Invoice View

- **Priority:** P2
- **Type:** feature
- **Module:** payments
- **Dependencies:** RP-069
- **Objective:** Provide a receipt for verified successful payments.
- **Detailed requirements:**
  - Show issuer details approved by the business, receipt number, amount, currency, date and provider reference.
  - Generate receipt only from verified successful payment state.
  - Avoid unsupported tax/invoice claims; consult the journal's accountant for required fields.
- **Acceptance criteria:**
  - Receipt cannot be generated from an unverified browser redirect.
  - Receipt numbers are unique.
  - Author can access only their own receipt unless admin permission applies.
- **Testing expectations:** Receipt data, uniqueness and authorization tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-071: Implement Refund Request and Admin Processing

- **Priority:** P2
- **Type:** feature
- **Module:** payments
- **Dependencies:** RP-065, RP-069
- **Objective:** Support refunds according to the published refund policy.
- **Detailed requirements:**
  - Allow a request/reason where policy permits and record admin decision.
  - Call provider refund API only from authorized server operations.
  - Record provider refund IDs and webhook-confirmed outcomes.
- **Acceptance criteria:**
  - Unauthorized users cannot issue refunds.
  - Refund state is auditable and reconciles with provider events.
  - Refunds follow policy and do not alter editorial decisions.
- **Testing expectations:** Refund sandbox and authorization tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-072: Implement Payment Reconciliation View

- **Priority:** P3
- **Type:** feature
- **Module:** payments
- **Dependencies:** RP-069, RP-070
- **Objective:** Help administrators compare application records with gateway references.
- **Detailed requirements:**
  - Provide date/status filters and export safe payment metadata.
  - Flag mismatches for manual investigation; do not silently rewrite state.
  - Restrict access and log exports/actions.
- **Acceptance criteria:**
  - View reconciles stored payment records.
  - Mismatches are visible with safe references.
  - No payment secrets are exposed.
- **Testing expectations:** Reconciliation query and role tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-073: Implement Production-Ready Acceptance Checklist

- **Priority:** P1
- **Type:** feature
- **Module:** publication
- **Dependencies:** RP-051, RP-019
- **Objective:** Ensure an accepted manuscript meets production requirements before publication.
- **Detailed requirements:**
  - Define required final files, author metadata, declarations, proof review and approved fee state if charges apply.
  - Track missing items explicitly.
  - Do not auto-publish solely because payment succeeded.
- **Acceptance criteria:**
  - Editor can see checklist completion state.
  - Publication is blocked until required approvals are complete.
  - Each checklist item has an auditable completion record.
- **Testing expectations:** Checklist state-transition tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-074: Implement Copyediting and Proof Version Workflow

- **Priority:** P2
- **Type:** feature
- **Module:** publication
- **Dependencies:** RP-038, RP-073
- **Objective:** Manage production files and proof corrections separately from review files.
- **Detailed requirements:**
  - Track production version, proof sent date, author corrections and approval.
  - Keep original accepted manuscript immutable.
  - Restrict production files to authorized roles until publication.
- **Acceptance criteria:**
  - Production versions are distinct from review versions.
  - Proof approval is recorded.
  - Public access is denied before publication.
- **Testing expectations:** Version and authorization tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-075: Implement DOI and External Identifier Fields

- **Priority:** P2
- **Type:** feature
- **Module:** publication
- **Dependencies:** RP-073
- **Objective:** Support DOI or other identifiers without falsely claiming registration.
- **Detailed requirements:**
  - Allow identifier fields to remain blank until legitimately assigned.
  - Document who registers identifiers and how resolution is checked.
  - Do not generate fake DOI strings or claim registration based on a local value.
- **Acceptance criteria:**
  - Blank/unregistered identifier is displayed appropriately or hidden publicly.
  - A public DOI link is shown only after validation/approval.
  - Identifier history is auditable.
- **Testing expectations:** Identifier validation and public rendering tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-076: Implement Publication Issue and Article Metadata Models

- **Priority:** P1
- **Type:** feature
- **Module:** publication
- **Dependencies:** RP-025, RP-073
- **Objective:** Store the metadata required to publish issues and articles.
- **Detailed requirements:**
  - Support issue/volume/year conventions selected by the editor, article title, abstract, authors, keywords, references, dates and file locations.
  - Use constraints to avoid duplicate article assignment/identifiers.
  - Document optional versus required metadata.
- **Acceptance criteria:**
  - Schema supports the approved publication model.
  - Migrations work cleanly.
  - Only authorized editorial users can change pre-publication metadata.
- **Testing expectations:** Schema constraints and metadata validation tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-077: Build Editor Publication Metadata Form

- **Priority:** P1
- **Type:** feature
- **Module:** publication
- **Dependencies:** RP-076
- **Objective:** Allow authorized staff to prepare public article metadata.
- **Detailed requirements:**
  - Validate title, abstract, author order, keywords, references and issue assignment.
  - Support preview before publishing.
  - Keep drafts private and record changes.
- **Acceptance criteria:**
  - Metadata can be saved as an unpublished draft.
  - Validation prevents incomplete required fields.
  - Only authorized roles can edit.
- **Testing expectations:** Form validation and access tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-078: Implement Publish, Unpublish and Correction Controls

- **Priority:** P1
- **Type:** security
- **Module:** publication
- **Dependencies:** RP-073, RP-076, RP-077
- **Objective:** Provide explicit, audited publication state transitions.
- **Detailed requirements:**
  - Require production checklist completion and editor permission before publishing.
  - Require a reason for unpublishing/correction and preserve prior publication history.
  - Do not delete a published record as a shortcut for corrections.
- **Acceptance criteria:**
  - Publishing is blocked if prerequisites are missing.
  - Publish/unpublish actions are audited.
  - Public visibility follows the persisted publication state.
- **Testing expectations:** Publication state-machine and authorization tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-079: Build Public Article Detail Page

- **Priority:** P1
- **Type:** feature
- **Module:** publication
- **Dependencies:** RP-076, RP-078
- **Objective:** Display published article metadata for readers.
- **Detailed requirements:**
  - Show title, authors, affiliations approved for publication, abstract, keywords, references, dates, issue and available identifiers.
  - Show a download link only when the file is approved for public release.
  - Render citations and special characters safely.
- **Acceptance criteria:**
  - Only published articles are accessible publicly.
  - Draft and unpublished article URLs return an appropriate not-found/denied response.
  - Metadata is accessible and mobile-friendly.
- **Testing expectations:** Public/private visibility tests and route tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-080: Implement Public Article PDF Delivery

- **Priority:** P1
- **Type:** security
- **Module:** publication
- **Dependencies:** RP-040, RP-078, RP-079
- **Objective:** Serve the final approved PDF to readers.
- **Detailed requirements:**
  - Publish only editor-approved final files.
  - Use a controlled public delivery path or public publication storage separate from private manuscripts.
  - Ensure private review files are never reused as public files accidentally.
- **Acceptance criteria:**
  - Public download works for published articles.
  - Unpublished/private files cannot be fetched by guessing a URL.
  - File content and metadata match the approved version.
- **Testing expectations:** Storage access tests and publication file audit.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-081: Build Issue Table of Contents and Archive Navigation

- **Priority:** P2
- **Type:** feature
- **Module:** publication
- **Dependencies:** RP-022, RP-079
- **Objective:** Present issue-level article listings in reading order.
- **Detailed requirements:**
  - Support issue landing page, article order, published dates and archive navigation.
  - Handle empty issues and unassigned published content according to the chosen policy.
  - Use stable URLs.
- **Acceptance criteria:**
  - Issue pages list only published articles assigned to that issue.
  - Order is consistent.
  - Archive navigation works for populated and empty states.
- **Testing expectations:** Issue query and route tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-082: Implement Article Citation Export

- **Priority:** P3
- **Type:** feature
- **Module:** publication
- **Dependencies:** RP-079
- **Objective:** Let readers copy common citation formats.
- **Detailed requirements:**
  - Provide a citation string based on real article metadata and the journal's selected style.
  - Offer copy-to-clipboard and optionally RIS/BibTeX if approved.
  - Do not invent missing volume, issue, page or DOI values.
- **Acceptance criteria:**
  - Citation output reflects stored metadata.
  - Missing fields are omitted rather than fabricated.
  - Copy/export works on supported browsers.
- **Testing expectations:** Citation formatter unit tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-083: Implement Publication Correction and Retraction Notices

- **Priority:** P2
- **Type:** policy
- **Module:** publication
- **Dependencies:** RP-018, RP-078
- **Objective:** Support corrections, expressions of concern and retraction notices according to policy.
- **Detailed requirements:**
  - Link notice to the affected article and preserve original record/history as policy requires.
  - Show status and notice clearly to readers.
  - Restrict notice creation to authorized editors and record reason/evidence references.
- **Acceptance criteria:**
  - Notice is visible on related article page.
  - Original history is not silently erased.
  - Actions are auditable.
- **Testing expectations:** Notice linkage and permission tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-084: Build Admin Dashboard and System Overview

- **Priority:** P2
- **Type:** feature
- **Module:** admin
- **Dependencies:** RP-032, RP-043
- **Objective:** Provide administrators with a protected overview of system activity.
- **Detailed requirements:**
  - Show operational counts for users, submissions, pending editorial actions and payment states.
  - Avoid displaying manuscript content or private review comments unnecessarily.
  - Use permission checks for every data source.
- **Acceptance criteria:**
  - Only administrators can access the dashboard.
  - Counts reflect stored data and have defined meanings.
  - Sensitive content is not embedded in dashboard responses.
- **Testing expectations:** Role access and aggregation tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-085: Implement CMS-Lite for Public Policy Pages

- **Priority:** P2
- **Type:** feature
- **Module:** admin
- **Dependencies:** RP-015, RP-018, RP-019
- **Objective:** Allow authorized staff to update public informational content.
- **Detailed requirements:**
  - Support drafts, preview, publish, updated date and author/editor attribution.
  - Sanitize rich text/HTML and restrict publishing permissions.
  - Version policy changes and retain effective dates.
- **Acceptance criteria:**
  - Only authorized editors/admins can publish content.
  - Unsafe HTML/scripts are rejected or sanitized.
  - Previous policy versions can be inspected.
- **Testing expectations:** Content authorization, sanitization and version tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-086: Implement Journal Settings and Branding Configuration

- **Priority:** P2
- **Type:** feature
- **Module:** admin
- **Dependencies:** RP-025, RP-084
- **Objective:** Make basic journal configuration manageable without code changes.
- **Detailed requirements:**
  - Support approved journal name, logo, contact details, timezone, language and public URL.
  - Validate URLs and upload images safely.
  - Keep multi-journal capability future-ready without implementing tenant complexity prematurely.
- **Acceptance criteria:**
  - Settings changes are authorized and audited.
  - Public pages use configured values.
  - Invalid branding/configuration cannot break rendering.
- **Testing expectations:** Settings validation and permission tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-087: Implement Publication Fee Configuration

- **Priority:** P1
- **Type:** feature
- **Module:** admin
- **Dependencies:** RP-065, RP-066
- **Objective:** Let authorized staff configure approved charges with change history.
- **Detailed requirements:**
  - Store amount, currency, effective date and applicable article types if needed.
  - Prevent changing a fee retroactively for an existing payable charge without explicit policy.
  - Require a second confirmation or approval if the owner wants that control.
- **Acceptance criteria:**
  - Only authorized staff can update fees.
  - Each charge snapshots the approved amount/currency at creation.
  - Fee changes are auditable.
- **Testing expectations:** Fee snapshot and authorization tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-088: Implement Data Retention and Account Deactivation Rules

- **Priority:** P2
- **Type:** policy
- **Module:** admin
- **Dependencies:** RP-018, RP-056
- **Objective:** Define what is retained and what happens when an account is deactivated.
- **Detailed requirements:**
  - Document retention periods for manuscripts, reviews, audit records, payment records and support requests based on legal/business advice.
  - Separate deactivation from destructive deletion where records must be retained.
  - Implement approved retention actions with logs and safeguards.
- **Acceptance criteria:**
  - Retention policy is documented and approved before automated deletion is enabled.
  - Deactivation blocks login/access as designed.
  - Any purge operation is narrowly scoped and auditable.
- **Testing expectations:** Account lifecycle tests; dry-run retention tests before deletion.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-089: Implement Administrative Audit Log Viewer

- **Priority:** P2
- **Type:** feature
- **Module:** admin
- **Dependencies:** RP-056, RP-084
- **Objective:** Let authorized administrators investigate system actions.
- **Detailed requirements:**
  - Filter by actor, action, target and date range.
  - Redact secrets and restrict access to sensitive event details.
  - Make logs read-only in the UI.
- **Acceptance criteria:**
  - Only authorized administrators can view logs.
  - Filters work and sensitive values remain redacted.
  - No edit/delete controls are provided.
- **Testing expectations:** Audit viewer permission and redaction tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-090: Implement CSV Export for Approved Administrative Reports

- **Priority:** P3
- **Type:** feature
- **Module:** admin
- **Dependencies:** RP-084
- **Objective:** Export selected operational reports for authorized administrators.
- **Detailed requirements:**
  - Allow only approved columns and filters.
  - Mitigate CSV formula injection and protect personal information.
  - Log exports and enforce role scope.
- **Acceptance criteria:**
  - Export respects filters and authorization.
  - CSV is safely escaped.
  - Confidential reviewer content is excluded unless an explicit policy permits it.
- **Testing expectations:** CSV safety and permission tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-091: Implement Server-Side Input Validation Standards

- **Priority:** P1
- **Type:** security
- **Module:** security
- **Dependencies:** RP-005, RP-010
- **Objective:** Standardize validation for API routes, server actions and form submissions.
- **Detailed requirements:**
  - Use shared schemas for request validation.
  - Reject invalid enums, oversized text, malformed IDs and unexpected fields where appropriate.
  - Return safe, consistent error responses without stack traces.
- **Acceptance criteria:**
  - Key write paths use server-side validation.
  - Validation behavior is documented.
  - Malformed inputs do not cause unhandled exceptions.
- **Testing expectations:** Unit and integration tests for valid/invalid boundaries.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-092: Implement Rate Limiting for Sensitive and Public Endpoints

- **Priority:** P1
- **Type:** security
- **Module:** security
- **Dependencies:** RP-005, RP-010
- **Objective:** Reduce abuse of authentication, invitation, contact and upload endpoints.
- **Detailed requirements:**
  - Choose a rate-limit mechanism compatible with deployment architecture.
  - Set per-endpoint limits and safe retry responses.
  - Avoid relying on in-memory limits if multiple production instances require shared limits.
- **Acceptance criteria:**
  - Sensitive endpoints are rate-limited in production configuration.
  - Limits and exclusions are documented.
  - Rate-limit responses do not reveal secrets.
- **Testing expectations:** Automated limit tests and multi-instance design review.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-093: Add CSRF, XSS, SSRF and Open Redirect Protections

- **Priority:** P1
- **Type:** security
- **Module:** security
- **Dependencies:** RP-005, RP-027
- **Objective:** Review common web attack surfaces and apply framework-appropriate protections.
- **Detailed requirements:**
  - Use safe output encoding and sanitize permitted rich text.
  - Validate redirect targets and any server-side URL fetching.
  - Apply CSRF protection where required by the auth/session design and avoid unsafe HTML rendering.
- **Acceptance criteria:**
  - Known risky patterns are absent or explicitly justified.
  - Security tests cover representative attack payloads.
  - No user-controlled URL can trigger unapproved server-side requests.
- **Testing expectations:** Security regression tests and static analysis.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-094: Secure File Upload and Download Threat Review

- **Priority:** P1
- **Type:** security
- **Module:** security
- **Dependencies:** RP-035, RP-040
- **Objective:** Review file handling against malicious uploads and access bypass.
- **Detailed requirements:**
  - Validate content, limits, storage keys and download authorization.
  - Consider malware scanning based on deployment/provider capability.
  - Avoid inline rendering of untrusted uploads on the application's origin.
- **Acceptance criteria:**
  - Threat review and mitigation decisions are documented.
  - Unauthorized and malformed downloads are rejected.
  - Any malware scanning limitation is disclosed to administrators.
- **Testing expectations:** Security tests with invalid files and access attempts.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-095: Add Secrets and Environment Configuration Management

- **Priority:** P1
- **Type:** developer-experience
- **Module:** security
- **Dependencies:** RP-004, RP-005
- **Objective:** Make environment setup safe and repeatable.
- **Detailed requirements:**
  - Provide `.env.example` with names/placeholders only.
  - Ensure environment files and credentials are ignored by Git.
  - Validate required variables at startup and redact secrets from logs.
- **Acceptance criteria:**
  - A new developer can identify required variables.
  - No real secrets appear in repository history or logs.
  - Missing required variables produce clear safe errors.
- **Testing expectations:** Environment validation tests and repository secret scan.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-096: Add Dependency, Static Analysis and Secret Scanning

- **Priority:** P1
- **Type:** quality
- **Module:** security
- **Dependencies:** RP-004, RP-010
- **Objective:** Catch common dependency and code-quality risks early.
- **Detailed requirements:**
  - Configure lint/type-check and dependency vulnerability checks.
  - Add secret scanning where repository tools permit.
  - Document how to triage findings and avoid blindly upgrading breaking dependencies.
- **Acceptance criteria:**
  - Checks run locally and/or in CI.
  - Findings are actionable and severity is documented.
  - Build fails on agreed blocking checks.
- **Testing expectations:** Run all configured checks on a clean branch.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-097: Implement Audit Logging for Security-Sensitive Actions

- **Priority:** P1
- **Type:** security
- **Module:** audit
- **Dependencies:** RP-056, RP-091
- **Objective:** Extend audit coverage to authentication, role, file and payment security events.
- **Detailed requirements:**
  - Log relevant success/failure events with safe metadata.
  - Never store passwords, session tokens, payment secrets or full private documents in logs.
  - Define retention/access rules with the audit policy.
- **Acceptance criteria:**
  - Required security events create logs.
  - Sensitive fields are redacted.
  - Logs are accessible only to authorized roles.
- **Testing expectations:** Audit event tests and log-redaction tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-098: Implement Privacy Review and Data Minimization

- **Priority:** P1
- **Type:** policy
- **Module:** security
- **Dependencies:** RP-018, RP-025
- **Objective:** Ensure collected personal data has a clear purpose and access rule.
- **Detailed requirements:**
  - Map data collected, purpose, access, retention and deletion/deactivation behavior.
  - Minimize fields shown publicly and in emails/logs.
  - Have the journal owner obtain appropriate legal/privacy review before launch.
- **Acceptance criteria:**
  - A data inventory and privacy checklist are documented.
  - Public API responses omit non-public fields.
  - Open legal/policy questions are clearly flagged rather than assumed solved.
- **Testing expectations:** Privacy projection tests and checklist review.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-099: Implement Backup and Restore Procedure

- **Priority:** P1
- **Type:** infrastructure
- **Module:** operations
- **Dependencies:** RP-025, RP-040
- **Objective:** Protect the database and publication assets from accidental loss.
- **Detailed requirements:**
  - Define database/object-storage backup scope, frequency, retention and responsible owner.
  - Document restore steps and access controls.
  - Perform a restore drill in a non-production environment before launch.
- **Acceptance criteria:**
  - Backup schedule and restore procedure are documented.
  - A test restore is completed and recorded.
  - Backup credentials are stored securely.
- **Testing expectations:** Restore drill and data-integrity spot checks.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-100: Create Incident Response and Security Contact Procedure

- **Priority:** P2
- **Type:** policy
- **Module:** operations
- **Dependencies:** RP-018, RP-097
- **Objective:** Prepare for account compromise, data exposure, payment mismatch and service outage.
- **Detailed requirements:**
  - Define severity levels, internal contacts, containment steps, evidence preservation and communication owner.
  - Include a procedure for disabling compromised credentials and revoking access.
  - Do not publish unsupported legal notification deadlines; have counsel confirm applicable obligations.
- **Acceptance criteria:**
  - Runbook is stored in private/internal documentation as appropriate.
  - Roles and escalation path are assigned.
  - A tabletop exercise is recorded before launch.
- **Testing expectations:** Tabletop exercise checklist.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-101: Create Continuous Integration Workflow

- **Priority:** P1
- **Type:** infrastructure
- **Module:** devops
- **Dependencies:** RP-005, RP-010, RP-096
- **Objective:** Run consistent checks on pull requests.
- **Detailed requirements:**
  - Run install, lint, type-check, unit tests and production build.
  - Use supported Node/package-manager versions and dependency caching where safe.
  - Do not put production secrets in pull-request workflows.
- **Acceptance criteria:**
  - CI runs on pull requests and main branch.
  - Failures block merging according to repository policy.
  - Workflow is documented.
- **Testing expectations:** Test with a deliberately failing check and a passing run.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-102: Add Unit Tests for Core Business Rules

- **Priority:** P1
- **Type:** quality
- **Module:** testing
- **Dependencies:** RP-010, RP-025
- **Objective:** Cover workflow and domain logic independently from UI.
- **Detailed requirements:**
  - Test submission state transitions, permissions, fee eligibility, payment states and publication prerequisites.
  - Use deterministic fixtures and avoid real external calls.
  - Keep tests aligned with documented requirements.
- **Acceptance criteria:**
  - Core rules have meaningful positive and negative tests.
  - Tests run in CI.
  - No test falsely assumes payment can change editorial decisions.
- **Testing expectations:** Run unit suite and review coverage of critical branches.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-103: Add Integration Tests for Database and Workflow APIs

- **Priority:** P1
- **Type:** quality
- **Module:** testing
- **Dependencies:** RP-025, RP-030, RP-036
- **Objective:** Test persistence and authorization across the main workflow.
- **Detailed requirements:**
  - Cover draft submission, submit, reviewer assignment, review, decision, revision, acceptance and publication prerequisites.
  - Use isolated test data and clean teardown.
  - Test concurrency/idempotency for important state changes.
- **Acceptance criteria:**
  - Integration tests run repeatably.
  - Cross-user access is tested.
  - Failed transactions do not leave partial inconsistent state.
- **Testing expectations:** Run integration suite against a disposable test database.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-104: Add End-to-End Tests for Author Journey

- **Priority:** P1
- **Type:** quality
- **Module:** testing
- **Dependencies:** RP-033, RP-036, RP-037
- **Objective:** Validate the author-facing journey in a browser.
- **Detailed requirements:**
  - Test registration/login as configured, draft creation, upload, submission and status display.
  - Include validation failures and private-data boundaries.
  - Use test storage and test accounts only.
- **Acceptance criteria:**
  - Happy path and key failure paths pass in CI or documented test environment.
  - No real email/payment is triggered in tests.
  - Screenshots/traces are retained only according to safe CI policy.
- **Testing expectations:** Playwright end-to-end suite.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-105: Add End-to-End Tests for Review and Editorial Decisions

- **Priority:** P1
- **Type:** quality
- **Module:** testing
- **Dependencies:** RP-046, RP-051, RP-052
- **Objective:** Test the reviewer/editor journey end to end.
- **Detailed requirements:**
  - Cover invite, accept/decline, assigned file access, review submission, revision decision and final decision.
  - Verify double-blind visibility and confidential comments.
  - Verify unauthorized role attempts fail.
- **Acceptance criteria:**
  - Main editorial paths pass in a test environment.
  - Review confidentiality assertions are included.
  - No automated acceptance based solely on reviewer scores exists.
- **Testing expectations:** Playwright suite with separate author/reviewer/editor test accounts.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-106: Add End-to-End Tests for Payment and Publication

- **Priority:** P1
- **Type:** quality
- **Module:** testing
- **Dependencies:** RP-069, RP-078, RP-080
- **Objective:** Verify that payment and publication prerequisites work together.
- **Detailed requirements:**
  - Use gateway sandbox or mocked signed webhook events.
  - Test invalid signature, duplicate webhook, payment failure and successful verified payment.
  - Confirm publication still requires production checklist and editor action.
- **Acceptance criteria:**
  - Unverified client redirects cannot mark payment successful.
  - Payment cannot accept a paper or publish it automatically.
  - End-to-end tests are deterministic.
- **Testing expectations:** Sandbox/mock integration tests.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-107: Create Manual QA Checklist and Test Matrix

- **Priority:** P1
- **Type:** quality
- **Module:** testing
- **Dependencies:** RP-102, RP-103, RP-104, RP-105, RP-106
- **Objective:** Provide a repeatable pre-release test plan.
- **Detailed requirements:**
  - Cover roles, permissions, devices, major workflow states, email, files, payments and recovery cases.
  - Identify test owner and evidence required for each critical case.
  - Include policy/content verification as well as technical checks.
- **Acceptance criteria:**
  - Checklist maps to core requirements.
  - Critical tests have pass/fail evidence.
  - Known limitations are recorded before release.
- **Testing expectations:** Run the checklist on staging and record results.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-108: Perform Performance and Query Review

- **Priority:** P2
- **Type:** quality
- **Module:** quality
- **Dependencies:** RP-021, RP-043, RP-084
- **Objective:** Avoid slow public pages and operational dashboards.
- **Detailed requirements:**
  - Inspect common queries, indexes, pagination and file delivery.
  - Set reasonable pagination limits and avoid unbounded result sets.
  - Measure representative pages/API calls using realistic non-sensitive seed data.
- **Acceptance criteria:**
  - Performance findings and fixes are documented.
  - List endpoints paginate or otherwise bound results.
  - No critical N+1 query or unbounded scan remains in reviewed paths.
- **Testing expectations:** Query inspection and repeatable load smoke test.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-109: Perform Security and Authorization Release Audit

- **Priority:** P1
- **Type:** quality
- **Module:** security
- **Dependencies:** RP-091, RP-092, RP-093, RP-094, RP-096, RP-097
- **Objective:** Review the application before production release.
- **Detailed requirements:**
  - Test direct API access across all roles, object ownership, file links, webhook verification and admin functions.
  - Review dependencies, secrets, security headers and error behavior.
  - Track findings by severity and block launch on unresolved critical/high findings.
- **Acceptance criteria:**
  - Audit report and remediation list exist.
  - Critical/high issues are fixed or release is explicitly blocked.
  - Evidence includes automated tests and manual checks.
- **Testing expectations:** Security regression suite and manual penetration-style checklist.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-110: Run Accessibility, Browser and Mobile Regression Tests

- **Priority:** P2
- **Type:** quality
- **Module:** testing
- **Dependencies:** RP-024, RP-107
- **Objective:** Validate key journeys across supported browsers and screen sizes.
- **Detailed requirements:**
  - Test current supported Chrome/Edge/Firefox/Safari versions as practical and mobile layouts.
  - Check keyboard operation, screen-reader labels, zoom and form errors.
  - Record unsupported browser assumptions.
- **Acceptance criteria:**
  - Critical workflows remain usable on target devices.
  - No high-impact layout or accessibility regressions remain.
  - Test matrix and findings are documented.
- **Testing expectations:** Cross-browser Playwright tests plus manual checks.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-111: Configure Staging Environment

- **Priority:** P1
- **Type:** infrastructure
- **Module:** deployment
- **Dependencies:** RP-095, RP-101
- **Objective:** Create a safe staging environment separate from production.
- **Detailed requirements:**
  - Configure staging app, database, storage and email sandbox/test mode.
  - Use separate credentials and non-production data.
  - Document deployment and reset process.
- **Acceptance criteria:**
  - Staging deploy is repeatable.
  - Staging cannot access production secrets/data.
  - Environment-specific configuration is validated.
- **Testing expectations:** Deploy smoke tests and environment isolation review.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-112: Configure Production Hosting and Domain

- **Priority:** P1
- **Type:** infrastructure
- **Module:** deployment
- **Dependencies:** RP-111, RP-109
- **Objective:** Prepare production hosting only after release checks pass.
- **Detailed requirements:**
  - Configure approved host, domain, HTTPS, DNS and environment variables.
  - Keep production deployment gated by required checks and owner approval.
  - Do not purchase services or alter DNS without explicit authorization.
- **Acceptance criteria:**
  - Deployment steps and rollback are documented.
  - HTTPS and domain configuration are verified.
  - Production credentials are managed securely.
- **Testing expectations:** Production smoke test after explicit approval.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-113: Configure Production Database Migrations and Access

- **Priority:** P1
- **Type:** infrastructure
- **Module:** deployment
- **Dependencies:** RP-025, RP-111
- **Objective:** Make production schema changes safe and controlled.
- **Detailed requirements:**
  - Document migration backup/rollback strategy and least-privilege database accounts.
  - Separate runtime credentials from migration credentials where supported.
  - Do not run destructive migrations against production without explicit approval and backup verification.
- **Acceptance criteria:**
  - Migration procedure is documented and tested in staging.
  - Production DB access follows least privilege.
  - Recovery steps are known.
- **Testing expectations:** Staging migration rehearsal and permission check.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-114: Configure Production Email Domain and Deliverability

- **Priority:** P2
- **Type:** infrastructure
- **Module:** deployment
- **Dependencies:** RP-060, RP-111
- **Objective:** Prepare transactional email delivery for real users.
- **Detailed requirements:**
  - Configure sender domain authentication records according to provider instructions.
  - Set verified sender identity, bounce/failure handling and rate limits.
  - Keep production sending disabled until owner approves sender/content.
- **Acceptance criteria:**
  - Provider test confirms configuration.
  - DNS instructions and sender approval are documented.
  - Email logs do not expose sensitive manuscript content.
- **Testing expectations:** Deliverability test to approved test mailbox.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-115: Configure Monitoring, Error Reporting and Alerts

- **Priority:** P1
- **Type:** infrastructure
- **Module:** operations
- **Dependencies:** RP-111
- **Objective:** Detect outages and important failures without leaking sensitive data.
- **Detailed requirements:**
  - Monitor availability, application errors, failed jobs, webhook failures and storage/database health where available.
  - Redact personal data, manuscript content and secrets from error reports.
  - Define alert thresholds and who receives alerts.
- **Acceptance criteria:**
  - Monitoring and alert ownership are documented.
  - Test alert is received by an approved recipient.
  - Sensitive payloads are redacted.
- **Testing expectations:** Simulated error/alert test.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-116: Create Operational Runbooks and Support Procedures

- **Priority:** P2
- **Type:** documentation
- **Module:** operations
- **Dependencies:** RP-099, RP-100, RP-115
- **Objective:** Document routine maintenance and incident tasks.
- **Detailed requirements:**
  - Include deploy/rollback, restore, failed job retry, payment mismatch, account lockout and contact escalation.
  - State required access and approval before sensitive operations.
  - Keep secrets out of runbooks.
- **Acceptance criteria:**
  - Runbooks are discoverable to authorized operators.
  - A second person can follow critical procedures in a rehearsal.
  - Procedures include verification and rollback steps.
- **Testing expectations:** Runbook walkthrough and evidence of completed rehearsal.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-117: Prepare Launch Readiness Review

- **Priority:** P1
- **Type:** process
- **Module:** release
- **Dependencies:** RP-018, RP-019, RP-098, RP-107, RP-109, RP-111
- **Objective:** Hold a formal go/no-go review before public launch.
- **Detailed requirements:**
  - Verify policy/content approval, real editorial roles, payment setup, backups, privacy, support contact and test results.
  - Confirm no placeholder fees, fake board members, fake metrics or unverified accreditation/index claims remain.
  - Require owner sign-off; document blocked items and launch decision.
- **Acceptance criteria:**
  - Checklist has named approver and evidence for each critical item.
  - Unresolved critical/high security issues block launch.
  - No live submissions/payments are enabled before approval.
- **Testing expectations:** Signed checklist and staging walkthrough.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-118: Perform Controlled Pilot with Test Users

- **Priority:** P2
- **Type:** process
- **Module:** release
- **Dependencies:** RP-117
- **Objective:** Validate the complete process with a small controlled group before broad promotion.
- **Detailed requirements:**
  - Use explicit test/pilot designation and informed participants.
  - Test submission, review, revision, acceptance, test payment or payment simulation, production and publication.
  - Define rollback and support process; do not misrepresent test content as real scholarship.
- **Acceptance criteria:**
  - Pilot feedback and defects are recorded.
  - No real payment is taken unless approved and policy-compliant.
  - Critical pilot defects are resolved before wider launch.
- **Testing expectations:** Pilot checklist, defect triage and retest evidence.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-119: Create Post-Launch Maintenance and Improvement Backlog

- **Priority:** P2
- **Type:** process
- **Module:** operations
- **Dependencies:** RP-117, RP-118
- **Objective:** Plan ongoing maintenance after initial release.
- **Detailed requirements:**
  - Track bug fixes, dependency updates, backup restore drills, policy reviews, usability improvements and accessibility follow-up.
  - Separate urgent security fixes from feature requests.
  - Avoid adding multi-journal support until a concrete requirement and migration plan exist.
- **Acceptance criteria:**
  - Recurring maintenance tasks have owners/cadence.
  - Post-launch issues are prioritized and traceable.
  - Multi-journal scope remains deferred unless explicitly approved.
- **Testing expectations:** Backlog review and maintenance ownership check.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

### RP-120: Finalize Project Handover and Technical Documentation

- **Priority:** P1
- **Type:** documentation
- **Module:** documentation
- **Dependencies:** RP-101, RP-111, RP-115, RP-116, RP-117
- **Objective:** Deliver maintainable documentation for the owner and future developers.
- **Detailed requirements:**
  - Document architecture, setup, environment variables, migrations, roles, workflow, testing, deployment, backups, incident response and known limitations.
  - Remove obsolete instructions and mark deferred features.
  - Ensure no credentials or private author/reviewer data appear in docs.
- **Acceptance criteria:**
  - A fresh developer can set up the project using documentation.
  - Deployment/rollback and recovery steps are verified.
  - Open issues, limitations and ownership are clearly listed.
- **Testing expectations:** Fresh setup walkthrough by someone other than the primary implementer where possible.
- **Definition of Done:** Apply the standard Definition of Done above; issue-specific acceptance criteria must be verified before closure.

## Instructions after ticket creation

1. Report all created issue IDs, GitHub issue numbers, titles, direct URLs, priorities and dependencies.
2. Report any RP IDs that already existed and were not duplicated.
3. Report permission failures or labels/project-board operations that could not be completed.
4. Verify the final count of RP-001–RP-120 and identify missing IDs.
5. Do not begin implementation of all tickets. Recommend the next unblocked ticket after reviewing dependencies and existing repository state.
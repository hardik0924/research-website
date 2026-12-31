PROJECT INITIALIZATION: RESEARCH-WEBSITE

You are acting as my Technical Architect, Project Manager, and AI Development Agent for a new software project.

I have already created an empty GitHub repository named:

research-website

Your first responsibility is to understand the project, establish a professional development and ticket-management workflow, and create the first 10 detailed GitHub Issues in this repository.

I am currently working alone and will use AI coding agents, including OpenCode, to implement the project. Therefore, the project must be organized so that I can develop it one ticket at a time, track progress, avoid unnecessary complexity, and maintain professional software development practices.

IMPORTANT: Do not start implementing the complete application yet. This task is for project initialization, planning, and ticket creation.

PART 1: UNDERSTAND THE PROJECT

1. Project Overview

We are building an academic research paper submission and publication website.

The platform will allow students and researchers to submit research papers, editors to evaluate submissions, reviewers to provide feedback, and authors to pay applicable publication fees after their papers have been accepted.

After the required editorial, payment, and production steps are completed, the platform will publish the approved research paper on a public website.

The platform must be designed for genuine academic publishing, with transparent editorial policies and a clear distinction between screening, peer review, acceptance, and publication.

Payment must never guarantee acceptance. Editorial decisions must remain independent of payment.

Initially, we want to build a single-journal platform. We may consider multiple journals in the future, so avoid architectural decisions that would make future expansion unnecessarily difficult.

2. Main User Roles

The platform will have the following roles:

A. Student / Author

- Register and log in.
- Verify email addresses.
- Manage personal profiles.
- Submit research papers.
- Enter paper titles, abstracts, keywords, and author information.
- Upload manuscript files.
- View submission status.
- Upload revised manuscripts.
- Receive editorial decisions.
- Pay applicable publication fees after acceptance.
- View payment history and receipts.
- Access published research papers.

B. Reviewer

- Access an assigned reviewer dashboard.
- View assigned manuscripts.
- Accept or decline review invitations.
- Declare conflicts of interest.
- Submit structured review reports.
- Provide comments for authors.
- Provide confidential comments for editors.
- Recommend revisions, acceptance, or rejection.
- Track review deadlines.

Reviewers must not be able to access manuscripts that have not been assigned to them.

C. Editor

- View and manage submissions.
- Perform initial screening.
- Assign reviewers.
- Track review progress.
- Request revisions.
- Evaluate reviewer feedback.
- Issue editorial decisions.
- Accept or reject submissions.
- Approve final manuscript versions for publication.

D. Administrator

- Manage users and roles.
- Manage journal settings.
- Manage research categories.
- View and manage submissions.
- Configure publication fees.
- Review payment records.
- Manage publication records.
- View reports and audit logs.
- Manage operational settings.

The exact permissions for each role must be enforced on the server, not only in the frontend.

3. Main Publication Workflow

The intended workflow is:

1. Student registers and verifies their account.
2. Student submits a manuscript.
3. Editor performs initial screening.
4. Editor assigns appropriate reviewers.
5. Reviewers evaluate the paper.
6. Editor makes an editorial decision.
7. If revisions are required, the student uploads a new manuscript version.
8. The paper is reviewed again when necessary.
9. The editor accepts or rejects the paper.
10. For an accepted paper, the system creates a payment request if a publication fee applies.
11. The backend verifies successful payment.
12. The final manuscript undergoes production checks.
13. Authorized editorial staff approve publication.
14. The paper receives a public article page and downloadable PDF.
15. The system preserves publication metadata and relevant editorial history.

Rejected papers must not enter the payment and publication workflow.

An accepted paper must not become publicly published merely because its payment succeeds.

The publication process must enforce all required conditions.

4. Initial Business Scope

For the first production release, plan for:

- One journal.
- One public website.
- Student registration and authentication.
- Student dashboard.
- Manuscript submission and private file storage.
- Editorial dashboard.
- Reviewer dashboard.
- Manuscript version management.
- Editorial decisions.
- Revision workflow.
- Publication-fee configuration.
- Payment gateway integration.
- Payment verification.
- Public article pages.
- Searchable publication archive.
- Administrative dashboard.
- Transactional emails.
- Basic reports and audit logs.
- Security testing.
- Production deployment.

Potential future features include DOI registration, advanced plagiarism-detection integration, automated typesetting, multiple journals, and advanced analytics.

Do not add these future features to the first implementation unless they are essential to the initial launch.

PART 2: TECHNICAL ARCHITECTURE

Use the following as the proposed default architecture.

Before finalizing it, inspect the repository and available development environment. If you identify a compelling technical reason to change something, explain it before making changes.

Proposed technology stack

Frontend:

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui where useful

Backend:

- Next.js server-side application
- Server-side business logic
- Validated API endpoints
- Explicit authorization checks

Database:

- PostgreSQL
- Prisma ORM
- Version-controlled database migrations

Authentication:

- Choose one suitable authentication solution.
- Evaluate Auth.js or Supabase Auth.
- Do not implement two independent authentication systems.

File storage:

- Private object storage for submitted manuscripts.
- Public access only for files intentionally published.
- Use temporary signed download links or an equivalent secure access mechanism for private files.

Payments:

- Evaluate Razorpay or Cashfree for an India-focused launch.
- Use test mode during development.
- Verify payment signatures and webhook authenticity on the server.
- Implement idempotent processing to prevent duplicate payment events from creating duplicate transactions or actions.

Email:

- Evaluate Resend or another suitable transactional email provider.

Testing:

- Vitest for suitable unit and integration tests.
- Playwright for browser-based end-to-end tests.

Version control:

- Git and GitHub.

Deployment:

- Evaluate Vercel for the application.
- Evaluate Supabase or another suitable managed PostgreSQL provider.
- Evaluate private object storage separately.

Do not purchase services, create paid subscriptions, or expose credentials without my explicit approval.

Architecture principles

1. Prefer a modular monolith over microservices for the initial release.
2. Keep business logic separate from UI components.
3. Enforce role-based access control on the server.
4. Use database transactions where needed for important state changes.
5. Never trust frontend payment-success messages.
6. Keep manuscript files private until intentionally published.
7. Preserve manuscript versions.
8. Maintain audit logs for important editorial and financial operations.
9. Use environment variables for secrets.
10. Keep development, staging, and production environments separate.
11. Add tests for critical business rules.
12. Avoid unnecessary dependencies and infrastructure.
13. Document architectural decisions.
14. Do not expose confidential reviewer feedback to authors.
15. Make publication status transitions explicit and validated.

PART 3: EXPLAIN AND ESTABLISH THE TICKET SYSTEM

I want to manage this project using a professional ticket-driven workflow similar to what software companies use.

Use GitHub Issues and GitHub Projects as the primary system if the repository and available permissions support them.

A ticket represents a clearly defined piece of work, such as implementing authentication, creating a database model, or verifying payment webhooks.

Every ticket must have:

- A unique identifier, such as RP-001.
- A clear title.
- A description of the problem or objective.
- Business context.
- Detailed requirements.
- Acceptance criteria.
- Dependencies.
- Priority.
- Work type.
- Relevant module labels.
- Testing requirements.
- Definition of Done.

Use these ticket types where applicable:

- Feature
- Bug
- Security
- Testing
- Documentation
- Infrastructure
- Research / Investigation

Use these priorities:

- P0: Critical blocker or urgent security issue.
- P1: High priority.
- P2: Medium priority.
- P3: Low priority.

Use these workflow states:

- Backlog
- Todo
- In Progress
- In Review
- Testing
- Done
- Blocked

If GitHub Projects supports these states in the selected project configuration, configure them there. Otherwise, explain the closest supported setup.

A ticket must not be marked Done merely because code was generated.

It is Done only when its acceptance criteria are satisfied, the required tests have been run, and any relevant review has been completed.

Ticket-driven development process

For every ticket:

1. Read the requirements.
2. Inspect the existing code.
3. Check dependencies.
4. Create a dedicated Git branch when implementation begins.
5. Implement only the defined ticket scope.
6. Review the changes.
7. Run relevant tests.
8. Fix any introduced errors.
9. Commit the changes with the ticket ID in the message.
10. Update the ticket with implementation and testing details.
11. Close it only when all completion requirements are satisfied.

Example branch:

feature/RP-023-user-registration

Example commit:

feat(RP-023): implement user registration

Do not start unrelated features while implementing a ticket.

If you discover that a ticket is too large, split it into smaller tickets and record the dependency relationships.

Do not modify production systems or deploy the application during this initial setup task.

PART 4: CREATE THE GITHUB PROJECT BOARD

Inspect the existing repository and determine which GitHub operations are available.

If you have the required permissions, create a GitHub Project named:

Research Website — Development Roadmap

Connect it to the research-website repository.

Configure a board with the following statuses:

- Backlog
- Todo
- In Progress
- In Review
- Testing
- Done
- Blocked

Create useful labels for:

Ticket types:

- feature
- bug
- security
- testing
- documentation
- infrastructure
- research

Priorities:

- P0-critical
- P1-high
- P2-medium
- P3-low

Modules:

- frontend
- backend
- database
- authentication
- submissions
- editorial
- reviewers
- payments
- publication
- notifications
- admin
- deployment

Effort:

- S-small
- M-medium
- L-large

Avoid creating unnecessary labels or an overly complicated workflow.

If the GitHub Project cannot be created because of permissions, create the issues if possible, then explain exactly what remains for me to configure manually.

Do not claim that a project board or label was created unless the operation actually succeeded.

PART 5: CREATE THE FIRST 10 GITHUB ISSUES

This is the primary deliverable.

Create the first 10 real GitHub Issues directly in the existing research-website repository.

Do not merely return issue descriptions in your response.

Use the following proposed issue list and create a separate issue for each item.

RP-001: Define Project Requirements and MVP Scope

Type: Research / Documentation

Priority: P0

Description:
Create the initial requirements document for the research publishing platform.

Document:

- Project objectives.
- Initial single-journal scope.
- User roles.
- Student submission workflow.
- Editorial review workflow.
- Revision process.
- Acceptance and rejection rules.
- Payment-after-acceptance workflow.
- Publication workflow.
- Initial launchfeatures.
- Out-of-scope features.
- Assumptions and unresolved decisions.

Acceptance criteria:

- The MVP scope is documented.
- Each user role is described.
- The manuscript lifecycle is documented.
- Editorial decisions are separated from payment.
- Required and optional features are identified.
- Unresolved business decisions are explicitly listed.
- The document is committed to the repository.

Dependencies:
None.

RP-002: Document the System Architecture

Type: Documentation / Research

Priority: P0

Description:
Document the proposed technical architecture before implementing business features.

Include:

- Frontend architecture.
- Backend architecture.
- Database.
- Authentication.
- Authorization.
- File storage.
- Payment integration.
- Email notifications.
- Deployment.
- Development, staging, and production environments.
- Security boundaries.
- External service dependencies.

Acceptance criteria:

- A system architecture document exists.
- The proposed stack is documented.
- Data flow between components is explained.
- Security-sensitive components are identified.
- Key architectural decisions are recorded.
- Unresolved architecture choices are listed.
- No paid service is activated.

Dependencies:
RP-001.

RP-003: Define the Database Schema

Type: Feature / Architecture

Priority: P1

Description:
Design the initial relational data model for the platform.

Evaluate the following entities:

- Users.
- Roles.
- Profiles.
- Journals.
- Categories.
- Submissions.
- Authors.
- Submission authors.
- Manuscript versions.
- Reviewers.
- Review assignments.
- Reviews.
- Editorial decisions.
- Payments.
- Payment events.
- Publications.
- Journal issues.
- Publication files.
- Notifications.
- Audit logs.

Acceptance criteria:

- Entity relationships are documented.
- Primary keys and foreign keys are defined.
- Required unique constraints are identified.
- Sensitive information is identified.
- Manuscript versions are preserved.
- Payment records are linked to the appropriate submission.
- The model supports the initial single-journal scope.
- The design is reviewed before implementation.

Dependencies:
RP-001, RP-002.

Important:
This ticket is initially for schema design, not necessarily implementation of every database table.

RP-004: Establish Git and Repository Conventions

Type: Infrastructure

Priority: P1

Description:
Establish the repository workflow for a solo developer using AI coding agents.

Define:

- Branch naming conventions.
- Commit message conventions.
- Pull request expectations.
- Environment file handling.
- Secret protection.
- Code review expectations.
- Ticket references in commits.
- Safe handling of uncommitted changes.

Acceptance criteria:

- Repository conventions are documented.
- Secrets are excluded from version control.
- An appropriate .gitignore exists if project files require it.
- Branch and commit naming conventions are documented.
- A contribution and development guide is added.
- Existing repository content is preserved.

Dependencies:
None.

RP-005: Initialize the Next.js Application

Type: Infrastructure / Feature

Priority: P1

Description:
Initialize the application using the approved architecture and technology stack.

Proposed stack:

- Next.js.
- React.
- TypeScript.
- Tailwind CSS.

Requirements:

- Create a clean application structure.
- Configure development scripts.
- Add basic application layout.
- Configure linting and formatting.
- Configure environment-variable handling.
- Add a basic health or application-status endpoint if appropriate.

Acceptance criteria:

- The application starts locally.
- The homepage loads.
- TypeScript checks pass.
- Linting passes.
- The production build succeeds.
- Environment secrets are not committed.
- Setup instructions are documented.

Dependencies:
RP-001, RP-002, RP-004.

Important:
Do not implement the entire public website or business features in this ticket.

RP-006: Configure PostgreSQL and Prisma

Type: Infrastructure / Database

Priority: P1

Description:
Configure the database integration after the initial architecture and schema decisions have been reviewed.

Requirements:

- Configure Prisma.
- Configure PostgreSQL connectivity.
- Establish migration conventions.
- Configure environment variables.
- Add a safe local development setup.
- Document how database migrations are applied.
- Avoid committing real credentials.

Acceptance criteria:

- The application can connect to the configured development database.
- Prisma is configured correctly.
- A sample migration can be generated and applied.
- Database configuration is documented.
- Secrets are not stored in source code.
- Migration instructions are reproducible.

Dependencies:
RP-003, RP-005.

Important:
Do not create the entire final production schema before the schema-design ticket has been reviewed.

RP-007: Implement Authentication

Type: Feature / Security

Priority: P1

Description:
Implement the initial authentication foundation.

Requirements:

- Select and document one authentication solution.
- Support registration and login.
- Support logout.
- Configure secure sessions.
- Plan email verification.
- Plan password recovery.
- Validate input.
- Protect authenticated routes.
- Handle authentication errors safely.

Acceptance criteria:

- Users can register and log in.
- Invalid credentials are rejected.
- Sessions are handled securely.
- Protected routes require authentication.
- Logout invalidates the appropriate session.
- Password recovery and email-verification behavior is documented or implemented according to the chosen solution.
- Relevant automated tests pass.

Dependencies:
RP-005, RP-006.

Important:
Do not implement all role-specific dashboards in this ticket.

RP-008: Implement Role-Based Access Control

Type: Feature / Security

Priority: P1

Description:
Implement the authorization foundation for the four main user roles.

Roles:

- Student / Author.
- Reviewer.
- Editor.
- Administrator.

Requirements:

- Define role permissions.
- Enforce authorization on the server.
- Restrict protected routes and actions.
- Prevent privilege escalation.
- Define how users receive and lose roles.
- Prevent reviewers from accessing unassigned manuscripts.
- Keep confidential reviewer comments restricted to authorized editorial users.

Acceptance criteria:

- Role permissions are documented.
- Unauthorized requests are rejected.
- Role checks are enforced server-side.
- Students cannot access other students' private submissions.
- Reviewers cannot access unassigned manuscripts.
- Only authorized editors can issue editorial decisions.
- Only authorized administrators can perform administrative actions.
- Tests cover both permitted and denied access.

Dependencies:
RP-003, RP-007.

Important:
Hiding a button in the frontend is not sufficient authorization.

RP-009: Design the Student Submission Workflow

Type: Feature / Architecture

Priority: P1

Description:
Design the initial manuscript submission workflow before implementing the full submission feature.

Document:

- Submission form fields.
- Required author information.
- Manuscript file requirements.
- Allowed file types.
- File size restrictions.
- Submission validation.
- Submission statuses.
- Draft behavior.
- Manuscript versioning.
- Submission confirmation.
- Access-control requirements.
- Error handling.

Define and validate the proposed status transitions, including:

- DRAFT.
- SUBMITTED.
- INITIAL_SCREENING.
- UNDER_REVIEW.
- REVISION_REQUIRED.
- REVISION_SUBMITTED.
- ACCEPTED.
- REJECTED.
- PAYMENT_PENDING.
- PAYMENT_COMPLETED.
- IN_PRODUCTION.
- PUBLISHED.
- WITHDRAWN.

These are proposed statuses. Document which transitions are permitted and whether additional intermediate states are needed.

Acceptance criteria:

- The workflow is documented.
- Required submission fields are defined.
- File validation rules are documented.
- Status transitions are explicit.
- Invalid transitions are rejected by design.
- Manuscript versioning requirements are documented.
- Payment and publication rules are clearly defined.
- The workflow is reviewed before implementation.

Dependencies:
RP-001, RP-002, RP-003, RP-008.

Important:
This is a workflow-design ticket, not the complete submission implementation.

RP-010: Establish Testing and Quality Standards

Type: Testing / Infrastructure

Priority: P1

Description:
Establish a repeatable testing strategy for the application.

Evaluate and configure:

- Unit testing.
- Integration testing.
- End-to-end testing.
- Type checking.
- Linting.
- Build verification.
- Authentication tests.
- Authorization tests.
- Manuscript access tests.
- Payment webhook tests.
- Publication workflow tests.

Acceptance criteria:

- The testing approach is documented.
- Suitable test tools are selected.
- Basic automated tests can run locally.
- A documented quality checklist exists.
- Critical security workflows have defined test requirements.
- The project has a repeatable validation procedure.
- No tests are falsely reported as passing.

Dependencies:
RP-005, RP-006.

Important:
Do not attempt to test unimplemented business features as though they already exist. Establish the testing foundation and document future test requirements.

PART 6: REQUIREMENTS FOR EVERY CREATED ISSUE

Each of the 10 GitHub Issues must include:

1. The ticket identifier in its title.
2. A detailed description.
3. Context and objective.
4. Scope and requirements.
5. Explicit acceptance criteria.
6. Dependencies on other tickets.
7. Testing expectations.
8. Definition of Done.
9. Priority and type labels where available.
10. A reference to the overall project documentation where appropriate.

Use GitHub issue checklists for acceptance criteria where possible.

Add dependency references between issues. If native dependency relationships are unavailable, include references to the prerequisite issues in the issue description.

Avoid making tickets excessively large.

If a proposed ticket cannot be completed independently because of an architectural dependency, document the dependency rather than implementing unrelated features prematurely.

PART 7: PROJECT DOCUMENTATION

If the repository is empty, create a minimal documentation structure appropriate to the first milestone.

Suggested files:

README.md
docs/requirements.md
docs/architecture.md
docs/database-design.md
docs/repository-workflow.md
docs/testing-strategy.md

Do not invent finalized decisions when the project owner has not approved them.

Mark uncertain decisions as:

- Proposed.
- Pending approval.
- Deferred.

The README should explain:

- What the project does.
- The planned technology stack.
- The intended user roles.
- The initial development workflow.
- How tickets are used.
- How to run the project once implementation begins.

Create only the documentation that is appropriate for the initial planning milestone. Avoid generating large amounts of placeholder content.

PART 8: IMPORTANT EXECUTION RULES

Follow these rules throughout the task.

1. Inspect the existing repository before making changes.
2. Verify that you have access to the correct repository.
3. Preserve existing files and history.
4. Do not create a second repository.
5. Do not assume GitHub permissions that have not been verified.
6. Do not expose tokens, secrets, or private credentials.
7. Do not purchase services.
8. Do not deploy a production application.
9. Do not implement the entire application.
10. Do not mark tickets complete when only their descriptions have been written.
11. Do not report GitHub Issues as created unless they actually exist.
12. Do not report a Project board as configured unless it actually exists.
13. Do not close the initial planning tickets merely because the initial documents have been created.
14. Avoid destructive Git operations.
15. Do not overwrite unrelated work.
16. If an operation fails, explain the failure and attempt a safe alternative if possible.
17. If you lack a required permission, continue with the actions you are authorized to perform and report the remaining manual step.
18. Do not ask me to perform actions on my mobile if you can complete them safely through your available tools.
19. Do not make unapproved business, payment, legal, or publication-policy decisions.
20. Keep all actions focused on project initialization and the first 10 tickets.

PART 9: FINAL VERIFICATION AND REPORT

After executing the task, provide a concise but complete report containing:

A. Repository

- Confirmed repository name and owner.
- Whether the repository was initially empty.
- Files created or modified.
- Current default branch, if available.

B. Ticket System

- Whether the GitHub Project was created.
- Whether labels were created.
- Whether workflow statuses were configured.
- Any permission limitations.

C. GitHub Issues

List all 10 created issues with:

- Ticket ID.
- Title.
- Issue number.
- Direct GitHub issue URL.
- Status.
- Priority.

Verify that all 10 issues exist before reporting success.

If only some issues were created, clearly identify which ones succeeded and which failed. Do not silently omit failures.

D. Documentation

List the documentation files created and summarize their purpose.

E. Architecture Decisions

List decisions that remain pending approval.

F. Recommended Next Action

Tell me exactly which ticket I should work on first and why.

The next development step should follow the dependency order. In general, project requirements and architecture should be established before implementation tickets begin.

FINAL INSTRUCTION

Start by inspecting the existing research-website repository and checking your available GitHub capabilities.

Then execute the initialization task.

Create the first 10 actual GitHub Issues with detailed descriptions and acceptance criteria.

Do not stop after giving me a plan. Perform the authorized repository and GitHub operations, verify the results, and report what actually succeeded.

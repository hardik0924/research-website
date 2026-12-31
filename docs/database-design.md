# Database Design

## Entities and Relationships

### Users

- Id (PK)
- Email (unique)
- Name
- Role (Student/Author, Reviewer, Editor, Administrator)
- Password hash
- Email verified
- Created at
- Updated at

### Roles

- Id (PK)
- Name (unique)
- Permissions (JSON or string enum)
- Created at

### Profiles

- Id (PK)
- UserId (FK → Users)
- RoleId (FK → Roles)
- Bio
- Avatar URL
- Created at
- Updated at

### Journals

- Id (PK)
- Name (unique)
- Description
- Publication fee (decimal)
- Currency
- Created at
- Updated at

### Categories

- Id (PK)
- Name (unique)
- Description
- JournalId (FK → Journals)
- Created at

### Submissions

- Id (PK)
- Title
- Abstract
- Keywords (string array)
- Status (enum: DRAFT, SUBMITTED, INITIAL_SCREENING, UNDER_REVIEW, REVISION_REQUIRED, REVISION_SUBMITTED, ACCEPTED, REJECTED, PAYMENT_PENDING, PAYMENT_COMPLETED, IN_PRODUCTION, PUBLISHED, WITHDRAWN)
- StudentId (FK → Users) - author
- JournalId (FK → Journals)
- CategoryId (FK → Categories, nullable)
- Manuscript file path (private until published)
- Created at
- Updated at

### Authors (on submissions)

- Id (PK)
- SubmissionId (FK → Submissions)
- UserId (FK → Users) - the submitting student
- Author order (integer, default 1)
- Is corresponding author (boolean)

### Reviewers

- Id (PK)
- UserId (FK → Users) - user with reviewer role
- Expertise areas (string array)
- Status (active, inactive)
- Created at
- Updated at

### Review Assignments

- Id (PK)
- SubmissionId (FK → Submissions)
- ReviewerId (FK → Reviewers)
- Status (pending, accepted, declined, completed)
- Declared conflicts of interest (text, nullable)
- Created at
- Updated at

### Reviews

- Id (PK)
- ReviewAssignmentId (FK → Review Assignments)
- Rating (integer, 1-5, nullable)
- Comments for authors (text, nullable)
- Confidential comments for editors (text)
- Status (in-progress, completed)
- Created at
- Updated at

### Editorial Decisions

- Id (PK)
- SubmissionId (FK → Submissions)
- EditorId (FK → Users with editor role)
- Decision (enum: revision_required, accept, reject)
- Comments (text, nullable)
- Revision requirements (text, nullable)
- Created at
- Updated at

### Payments

- Id (PK)
- SubmissionId (FK → Submissions)
- Amount (decimal)
- Currency (default: INR)
- Provider (razorpay/cashfree)
- Provider payment ID (nullable)
- Provider signature (nullable)
- Status (pending, completed, failed, refunded)
- Transaction ID (nullable)
- Created at
- Updated at

### Payment Events

- Id (PK)
- PaymentId (FK → Payments)
- Event type (webhook, refund, etc.)
- Provider response (JSON)
- Processed successfully (boolean)
- Created at

### Publications

- Id (PK)
- SubmissionId (FK → Submissions)
- Published at
- PDF file path (public access)
- Article page URL
- Metadata (JSON)
- Created at

### Journal Issues

- Id (PK)
- JournalId (FK → Journals)
- Issue number (integer)
- Published at
- Title
- Description
- Created at

### Audit Logs

- Id (PK)
- Entity type (submission, payment, user, etc.)
- EntityId (FK)
- Action (created, updated, status_changed, etc.)
- UserId (FK → Users who performed action, nullable)
- Details (JSON, nullable)
- Created at

## Unique Constraints

- Users.email: unique
- Journals.name: unique (within scope)
- Submissions: composite unique on (StudentId, JournalId) - one submission per student per journal
- Users.RoleId: unique (one role per user)

## Manuscript Versioning

- Each Submission can have multiple manuscript file versions
- Previous versions preserved (not deleted)
- File path includes version identifier
- Original manuscript always retained

## Payment Records Linking

- Payments.SubmissionId links to the submission that the payment is for
- A payment is created only after editorial acceptance
- Payment status tracked independently of submission status
- Idempotent webhook processing prevents duplicate transactions

## Single-Journal Model Support

- All entities scoped to JournalId where applicable
- Default journal used if multiple exist in future
- Migration path from single to multiple journals documented

## Sensitive Information Identification

- Password hashes in Users
- Confidential comments in Reviews (visible only to editors/admins)
- Payment provider signatures and secrets (environment variables)
- Confidential comments for editors in Review Assignments

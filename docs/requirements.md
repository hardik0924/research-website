# Requirements Document

## Project Objectives

Build a single-journal academic research paper submission and publication platform that:
- Allows students/researchers to submit papers
- Enables editorial review with transparent workflow
- Supports publication fees payable only after acceptance
- Publishes accepted papers on a public website

## Initial Single-Journal Scope

- One journal only (multiple journals considered for future)
- One public website
- Student registration and authentication
- Student dashboard
- Manuscript submission and private file storage
- Editorial dashboard
- Reviewer dashboard
- Manuscript version management
- Editorial decisions (accept, reject, request revision)
- Revision workflow
- Publication-fee configuration
- Payment gateway integration
- Payment verification
- Public article pages
- Searchable publication archive
- Administrative dashboard
- Transactional emails
- Basic reports and audit logs
- Security testing
- Production deployment

## Out-of-Scope Features (Initial Launch)

- DOI registration
- Advanced plagiarism-detection integration
- Automated typesetting
- Multiple journals
- Advanced analytics

## User Roles

### Student / Author

- Register and log in
- Verify email addresses
- Manage personal profiles
- Submit research papers (title, abstract, keywords, author info)
- Upload manuscript files
- View submission status
- Upload revised manuscripts
- Receive editorial decisions
- Pay applicable publication fees after acceptance
- View payment history and receipts
- Access published research papers

### Reviewer

- Access assigned reviewer dashboard
- View assigned manuscripts
- Accept or decline review invitations
- Declare conflicts of interest
- Submit structured review reports
- Provide comments for authors
- Provide confidential comments for editors
- Recommend revisions, acceptance, or rejection
- Track review deadlines

### Editor

- View and manage submissions
- Perform initial screening
- Assign reviewers
- Track review progress
- Request revisions
- Evaluate reviewer feedback
- Issue editorial decisions
- Accept or reject submissions
- Approve final manuscript versions for publication

### Administrator

- Manage users and roles
- Manage journal settings
- Manage research categories
- View and manage submissions
- Configure publication fees
- Review payment records
- Manage publication records
- View reports and audit logs
- Manage operational settings

## Manuscript Lifecycle

1. Student registers and verifies account
2. Student submits manuscript
3. Editor performs initial screening
4. Editor assigns appropriate reviewers
5. Reviewers evaluate the paper
6. Editor makes editorial decision
7. If revisions required: student uploads new manuscript version
8. Paper reviewed again when necessary
9. Editor accepts or rejects paper
10. For accepted paper: system creates payment request if fee applies
11. Backend verifies successful payment
12. Final manuscript undergoes production checks
13. Authorized editorial staff approve publication
14. Paper receives public article page and downloadable PDF
15. System preserves publication metadata and editorial history

### Status Transitions (Proposed)

- DRAFT → SUBMITTED → INITIAL_SCREENING → UNDER_REVIEW
- UNDER_REVIEW → REVISION_REQUIRED → REVISION_SUBMITTED → ACCEPTED
- UNDER_REVIEW → REJECTED
- ACCEPTED → PAYMENT_PENDING → PAYMENT_COMPLETED → IN_PRODUCTION → PUBLISHED
- Any status → WITHDRAWN
- Rejected papers must not enter payment and publication workflow
- Accepted paper must not become publicly published merely because payment succeeds

## Payment Rules

- Payment must never guarantee acceptance
- Editorial decisions must remain independent of payment
- Publication fee applies only after acceptance
- Backend verifies successful payment before publication
- Idempotent payment processing to prevent duplicate transactions

## Assumptions and Unresolved Decisions

- Authentication solution to be selected (Auth.js vs Supabase Auth)
- Payment gateway (Razorpay vs Cashfree) to be finalized
- Database schema to be designed and reviewed
- Deployment platform (Vercel vs self-hosted) to be decided
- Managed PostgreSQL provider to be selected

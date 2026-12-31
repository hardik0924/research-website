# Architecture Document

## Proposed Technology Stack

### Frontend

- **Next.js**: React framework with server-side rendering and app router
- **React**: UI library
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **shadcn/ui**: Component library where useful

### Backend

- **Next.js server-side application**: Server-side business logic
- **Validated API endpoints**: Explicit authorization checks
- **Prisma ORM**: Database client and migrations

### Database

- **PostgreSQL**: Relational database
- **Prisma ORM**: ORM and version-controlled migrations

### Authentication

- Evaluate **Auth.js** or **Supabase Auth**
- Select one solution — do not implement two independent systems

### File Storage

- Private object storage for submitted manuscripts
- Public access only for files intentionally published
- Temporary signed download links for private files

### Payments

- Evaluate **Razorpay** or **Cashfree** for India-focused launch
- Use test mode during development
- Verify payment signatures and webhook authenticity on server
- Implement idempotent processing to prevent duplicate payment events

### Email

- Evaluate **Resend** or another suitable transactional email provider

### Testing

- **Vitest**: Unit and integration tests
- **Playwright**: Browser-based end-to-end tests

### Deployment

- Evaluate **Vercel** for application hosting
- Evaluate **Supabase** or another managed PostgreSQL provider
- Evaluate private object storage separately

## Architecture Principles

1. Prefer modular monolith over microservices for initial release
2. Keep business logic separate from UI components
3. Enforce role-based access control on the server (not just frontend)
4. Use database transactions for important state changes
5. Never trust frontend payment-success messages
6. Keep manuscript files private until intentionally published
7. Preserve manuscript versions
8. Maintain audit logs for important editorial and financial operations
9. Use environment variables for secrets
10. Keep development, staging, and production environments separate
11. Add tests for critical business rules
12. Avoid unnecessary dependencies and infrastructure
13. Document architectural decisions
14. Do not expose confidential reviewer feedback to authors
15. Make publication status transitions explicit and validated

## Data Flow Overview

1. **Student submits manuscript**: Frontend → API route → Prisma → PostgreSQL
2. **Editor assigns reviewers**: API route → update submission with reviewer assignments
3. **Reviewer submits report**: Frontend → API route → Prisma → PostgreSQL
4. **Editor issues decision**: API route → update submission status → if accepted → create payment request
5. **Payment processed**: Payment gateway webhook → server verification → update payment status
6. **Publication**: After payment verification → production checks → editorial approval → public page

## Security Boundaries

- All authorization enforced server-side
- Manuscript files private by default
- Reviewer access restricted to assigned manuscripts only
- Confidential reviewer comments visible only to editors/administrators
- Payment data never exposed in frontend
- Environment variables for all secrets

## External Service Dependencies

- Authentication provider (Auth.js or Supabase)
- Payment gateway (Razorpay or Cashfree)
- Transactional email provider (Resend)
- Object storage for files (to be evaluated)
- Managed PostgreSQL (Supabase or similar)

## Development Environments

- **Development**: Local PostgreSQL, environment variables, vitest/playwright
- **Staging**: Separate database and environment, Vercel preview deployments
- **Production**: Vercel (or self-hosted), managed PostgreSQL, real payment gateway

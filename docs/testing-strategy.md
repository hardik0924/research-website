# Testing Strategy

## Testing Approach

Establish a repeatable testing strategy for the application with the following layers:

### Unit Testing (Vitest)

- Test individual functions and utilities in isolation
- Test Prisma model methods and queries
- Test API route handlers with mocked dependencies
- Test authentication and validation logic
- Test status transition logic for submissions
- Test payment webhook processing

### Integration Testing (Vitest)

- Test API endpoints with real database connections (test database)
- Test authentication flow end-to-end
- Test submission creation with form validation
- Test reviewer assignment and access control
- Test payment flow in isolation

### End-to-End Testing (Playwright)

- User registration and login flow
- Manuscript submission workflow (all status transitions)
- Editor review assignment and workflow
- Payment processing after acceptance
- Publication and public article page access
- Administrative dashboard access
- Unauthorized access attempts (security testing)

### Type Checking (TypeScript)

- Run `npx tsc --noEmit` as part of CI
- Zero TypeScript errors expected for new code
- Enforce strict mode

### Linting (ESLint + Tailwind CSS Linter)

- Run `npx eslint .` to check for code issues
- Fix all linting errors before commit
- Tailwind CSS class scanning for unused styles

### Build Verification

- Run `next build` to verify production build succeeds
- Ensure no build errors before merge
- Test production build in CI

## Authentication Tests

- Users can register and log in
- Invalid credentials are rejected
- Sessions are handled securely
- Protected routes require authentication
- Logout invalidates the appropriate session
- Test with Vitest and mocked authentication

## Authorization Tests

- Unauthorized requests are rejected (403)
- Role checks are enforced server-side
- Students cannot access other students' private submissions
- Reviewers cannot access unassigned manuscripts
- Only authorized editors can issue editorial decisions
- Only authorized administrators can perform administrative actions
- Test with Playwright: try accessing routes as different roles

## Manuscript Access Tests

- Students can access their own submissions
- Students cannot access other students' submissions
- Editors can access all submissions
- Reviewers can only access assigned manuscripts
- Public pages accessible for published papers

## Payment Webhook Tests

- Successful payment webhook updates payment status
- Failed payment webhook handles failure gracefully
- Idempotent processing: same webhook twice does not create duplicate
- Payment verification on server before status update
- Test with Vitest: mocked webhook requests

## Publication Workflow Tests

- Complete workflow: submit → screen → review → decision → payment → publish
- Rejected papers do not enter payment workflow
- Accepted paper not published without payment verification
- Status transitions validated at each step
- Test with Playwright: end-to-end workflow

## Quality Checklist

- [ ] Unit tests pass for all changed code
- [ ] Integration tests pass
- [ ] E2E tests pass for critical workflows
- [ ] TypeScript type checks pass
- [ ] Linting passes with no errors
- [ ] Production build succeeds
- [ ] No secret keys committed to repository
- [ ] All acceptance criteria for the ticket are satisfied
- [ ] Security review completed for relevant changes

## Repeatable Validation Procedure

1. Run `pnpm install` (or `npm install`)
2. Run `npx prisma generate`
3. Run `npx prisma migrate deploy` (if migrations exist)
4. Run `npx tsc --noEmit`
5. Run `npx eslint .`
6. Run `pnpm test:unit` (Vitest)
7. Run `pnpm test:e2e` (Playwright)
8. Run `next build`
9. Verify no secrets in git diff

## Testing Dependencies

- Vitest: unit and integration tests
- Playwright: end-to-end browser tests
- msw (Mock Service Worker): API mocking for tests
- Supertest: HTTP assertion library

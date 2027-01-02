# RP-121: Authentication and private record security rollout

This patch closes the credential bypass, plaintext password storage and unauthenticated submission/notification API paths in the initial prototype. It deliberately does **not** implement full registration verification, manuscript upload, reviewer UI, payments or publication. Do not launch until those flows and production deployment are tested.

## Operator steps
1. Configure a real PostgreSQL database using `DATABASE_URL`, generate Prisma Client, and apply reviewed database migrations before deployment. The pg adapter is required by the installed Prisma version. Do not point test runs at production.
2. Set a strong new `NEXTAUTH_SECRET` (or `AUTH_SECRET`) and the actual `NEXTAUTH_URL` origin. Rotate the old secret to invalidate sessions issued by the insecure prototype. All users must sign in again. The new token version also rejects old sessions independently.
3. Treat any existing plaintext password as compromised. Never export or log it. Disable affected accounts and use a separately verified password reset/account recovery workflow before re-enabling them. Old plaintext entries intentionally cannot authenticate; if only disposable test users exist, remove and recreate them through the new registration. If real personal data was exposed, investigate and follow applicable incident-response requirements.
4. Create exactly one internal publication collection (currently stored using the legacy `Journal` model), or set `PUBLICATION_COLLECTION_ID` to an existing collection's ID. Do not display the internal collection as an ISSN-registered journal.
5. Keep Google sign-in disabled until verified provider identities are safely linked to local accounts. Credential sign-in uses `/api/auth/[...nextauth]` (NextAuth's default base path).
6. Test using a staging database: registration, invalid credentials, valid credentials, cross-account list and notification access, database outage, real manuscript storage, security headers, and session expiration.

## Intentional limitations / follow-up
- Draft metadata can be saved, but no manuscript path can yet be accepted from a browser. The submission UI now describes this as a draft; finish the upload flow separately.
- Public pages still include prototype content and the design PR #132 must be reviewed separately.
- The notification page now reads the authenticated user at request time, with an owner-scoped mark-read action. The dashboard still needs a real authenticated workflow. Two page logic changes overlap with the visual redesign in PR #132; preserve those security rules and the redesigned appearance on rebase.
- Email verification, password-reset delivery, brute-force/rate limiting, verified OAuth, storage, payments and publication remain launch requirements.
- Run npm test, npm run lint, Prisma validation/generation and npm run build before merging; verify integration against real staging PostgreSQL.

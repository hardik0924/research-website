# Environment Configuration

This document describes the environment variables and deployment configuration for the research publishing platform.

## Environment Variables

### Required Variables

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/research_website?schema=public` | Yes |
| `NEXTAUTH_SECRET` | Secret for NextAuth JWT signing | 32-character random string | Yes |
| `NEXTAUTH_URL` | Base URL for the application | `http://localhost:3000` or `https://staging.researchjournal.example` | Yes |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | `123456789.apps.googleusercontent.com` | No (optional auth provider) |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret | `GOCSPX-xxxxx` | No (optional auth provider) |

### Vercel Deployment Variables

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `VERCEL_TOKEN` | Vercel API token | `xxxx-xxxx-xxxx` | Yes |
| `VERCEL_ORG_ID` | Vercel organization ID | `team_xxxxx` | Yes |
| `VERCEL_PROJECT_ID` | Vercel project ID | `prj_xxxxx` | Yes |

## Environments

### Development
- Local PostgreSQL database
- Local Next.js dev server (`npm run dev`)
- Environment file: `.env` (not committed to version control)
- `.env.example` provides a template

### Staging
- Deployed to Vercel via GitHub Actions
- Environment variables configured in Vercel project settings
- Database migrations run automatically via `prisma migrate deploy`
- GitHub Actions environment: `staging`

### Production
- Deployed to Vercel via GitHub Actions (manual trigger or release)
- Environment variables configured in Vercel project settings
- Database migrations run automatically via `prisma migrate deploy`

## CI/CD Pipeline

### CI Workflow (`.github/workflows/ci.yml`)

Triggers on:
- Pull requests to `main`
- Pushes to `main`

Steps:
1. **Lint** — Runs ESLint on the codebase
2. **Test** — Runs Vitest test suite
3. **Build** — Runs `next build` to verify production build succeeds

All three jobs must pass before a PR can be merged.

### Deploy Workflow (`.github/workflows/deploy.yml`)

Triggers on:
- Pushes to `main`

Steps:
1. Checkout code
2. Setup Node.js (v20)
3. Install dependencies (`npm ci`)
4. Run ESLint
5. Run tests (Vitest)
6. Generate Prisma Client (`npx prisma generate`)
7. Run database migrations (`npx prisma migrate deploy`)
8. Run production build (`npm run build`)
9. Deploy to Vercel staging

### Rollback

Rollback is handled by reverting the commit that introduced the issue on `main` and pushing the revert. Vercel will automatically redeploy the previous commit. Alternatively, use the Vercel dashboard to roll back to a previous deployment.

## Database Migrations

Schema changes are managed via Prisma migrations:
1. Edit `prisma/schema.prisma`
2. Run `npx prisma migrate dev --name <migration_name>` locally to create a migration
3. Commit the migration files in `prisma/migrations/`
4. On deployment, `npx prisma migrate deploy` applies pending migrations

Never edit migration files directly after they have been applied to a deployed environment.

## Secrets Management

Never commit secrets to version control:
- `.env` is in `.gitignore`
- `.env.example` is committed as a template (no real values)
- CI/CD secrets are stored in GitHub repository secrets (Settings → Secrets and variables → Actions)
- Vercel secrets are stored in the Vercel project settings

## Local Development Setup

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Fill in the required values in `.env`
3. Install dependencies:
   ```bash
   npm install
   ```
4. Generate Prisma client:
   ```bash
   npx prisma generate
   ```
5. Run database migrations:
   ```bash
   npx prisma migrate dev
   ```
6. Start the development server:
   ```bash
   npm run dev
   ```

## Rollback Procedure

1. Identify the commit to revert
2. Create a revert commit:
   ```bash
   git revert <commit-hash>
   ```
3. Push to `main`:
   ```bash
   git push origin main
   ```
4. Vercel automatically redeploys the previous state
5. Database migrations are NOT automatically rolled back — handle schema changes manually if needed

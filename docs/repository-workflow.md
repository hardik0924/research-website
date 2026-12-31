# Repository Workflow

## Branch Naming Conventions

- `main`: Production-ready code only
- `feature/RP-XXX-description`: New feature implementation
- `fix/RP-XXX-description`: Bug fix
- `hotfix/RP-XXX-description`: Critical production fix
- `RP-XXX` is the ticket identifier

### Example Branches

- `feature/RP-005-nextjs-setup`
- `fix/RP-002-readme-typo`
- `hotfix/RP-001-workflow-doc`

## Commit Message Conventions

```
<type>(RP-XXX): <description>

[optional body]

[optional footer]
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Formatting, missing semicolons, etc.
- `refactor`: Code refactoring
- `test`: Adding missing tests
- `chore`: Maintenance tasks

### Example Commit Messages

```
feat(RP-005): initialize next.js application with typeScript

- Add next.js v14 with app router
- Configure TypeScript strict mode
- Set up Tailwind CSS
- Add basic homepage layout
```

```
fix(RP-003): fix user role enum missing in prisma schema

- Add Student role value
- Fix reviewer permission boundary
```

## Pull Request Expectations

- One ticket per PR (do not combine multiple tickets)
- PR title must include RP-XXX identifier
- Description must reference the acceptance criteria
- All checks must pass before merge
- Code review required for all changes
- Update the ticket with implementation details after PR merge

## Environment File Handling

- Copy `.env.example` to `.env` for local development
- Never commit `.env` files
- All secrets must come from environment variables
- `.env` file format:

```
DATABASE_URL="postgresql://user:password@localhost:5432/research_db"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
AUTH_SECRET="your-auth-secret-here"
PAYMENT_SECRET="your-payment-secret-here"
EMAIL_FROM="no-reply@research-website.com"
```

## Secret Protection

- `.gitignore` must include `.env`
- Add `.env*` to gitignore if not present
- Use git-crypt or similar for extra protection (optional)
- Never hardcode credentials in source

## Ticket References in Commits

- Every commit that addresses a ticket must include the ticket ID in the commit message
- Format: `feat(RP-XXX)` or `fix(RP-XXX)`
- This enables tracking via GitHub API

## Safe Handling of Uncommitted Changes

- Use `git stash` before switching branches for unrelated work
- Commit or stash all changes before pulling
- Resolve merge conflicts carefully — do not discard work unintentionally
- Run `git status` before and after any git operation

## Contribution and Development Guide

1. Pull the latest main branch
2. Create a new branch: `feature/RP-XXX-description`
3. Implement only the defined ticket scope
4. Run relevant tests
5. Commit with ticket reference
6. Open PR against main
7. Address code review feedback
8. After PR merge, update the ticket
9. Switch back to main and pull latest

## Existing Repository Content

- `setup.md`: Project initialization requirements (source of truth for this setup task)
- `README.md`: Project overview and development workflow
- `docs/`: Documentation directory
- `.gitignore`: Will be maintained as part of setup

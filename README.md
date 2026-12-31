# Research Website

An academic research paper submission and publication platform.

## Project Overview

We are building a single-journal platform for students and researchers to submit research papers, undergo editorial review, and publish accepted papers. The platform enforces a clear separation between editorial decisions and payment — payment never guarantees acceptance.

## User Roles

- **Student / Author**: Register, submit manuscripts, view status, pay publication fees after acceptance
- **Reviewer**: Evaluate assigned manuscripts, submit structured reports
- **Editor**: Screen submissions, assign reviewers, issue editorial decisions, approve publication
- **Administrator**: Manage users, journal settings, publication records

## Technology Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Backend**: Next.js server-side application
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: To be selected (Auth.js or Supabase Auth)
- **Payments**: Razorpay or Cashfree (test mode)
- **Email**: Resend or similar
- **Deployment**: Vercel, Supabase PostgreSQL

## Development Workflow

- Ticket-driven development using GitHub Issues
- Branch naming: `feature/RP-XXX-description`, `fix/RP-XXX-description`
- Commit messages: `feat(RP-XXX): description`
- Do not implement entire application at once — one ticket at a time

## Ticket System

Manage this project using GitHub Issues with identifiers RP-001 through RP-010 (and beyond). See the issue tracker for the current backlog.

## Getting Started

Pending — will be documented as tickets are completed.

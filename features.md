# Research Publishing Platform — Feature & Page Reference

This document captures the features, pages, and design patterns observed across leading academic research publishing websites. It is intended as a reference for planning and building the research-website platform.

## Platforms Researched

| Platform | URL | Type |
|----------|-----|------|
| PLOS ONE | https://journals.plos.org/plosone/ | Open access mega-journal |
| Nature | https://www.nature.com/ | Multidisciplinary science journal |
| Springer Nature Link | https://link.springer.com/journals | Journal / book publisher platform |
| IEEE Xplore | https://ieeexplore.ieee.org/ | Engineering / CS digital library |
| ACM Digital Library | https://dl.acm.org/ | Computing research library |
| ScholarJMS (design guide) | https://scholarjms.com/blog/journal-website-design | Journal publishing platform guidance |

---

## 1. Core Pages Every Journal Website Needs

These pages are considered the minimum credible structure for an academic journal site.

| Page | Purpose | PLOS ONE | Nature | Springer |
|------|---------|----------|--------|----------|
| **Home / Landing** | Communicate subject area, link to current issue, submission, about | ✅ | ✅ | ✅ |
| **About / Journal Information** | Mission, ISSN, publisher, indexing, contact | ✅ | ✅ | ✅ |
| **Aims & Scope** | Subject focus so authors can judge fit | ✅ | ✅ | ✅ |
| **Editorial Board** | Names, roles, affiliations — primary credibility signal | ✅ | ✅ | ⚠️ |
| **Author Guidelines** | Submission requirements, formatting, file types | ✅ | ✅ | ✅ |
| **Reviewer Guidelines** | How to review, conflicts of interest, confidentiality | ✅ | ✅ | ⚠️ |
| **Submission Access / Submit Now** | Entry to manuscript submission system | ✅ | ✅ | ✅ |
| **Publication Ethics / Policies** | COPE-aligned ethics, corrections, retractions | ✅ | ✅ | ⚠️ |
| **Current Issue** | Latest published issue, table of contents | ✅ | ✅ | ✅ |
| **Archives / Browse Issues** | Historical issues by volume and issue | ✅ | ✅ | ✅ |
| **Article Page** | Individual paper with metadata, abstract, DOI, PDF | ✅ | ✅ | ✅ |
| **Search** | Site-wide search across titles, authors, keywords | ✅ | ✅ | ✅ |
| **Contact** | Editorial office contact information | ✅ | ✅ | ✅ |

### Additional Recommended Pages

| Page | Purpose |
|------|---------|
| **Author Guidelines** (detailed) | Formatting, word count, reference style, figure/table requirements |
| **Reviewer Guidelines** | Review structure, rating scales, confidential comments for editors |
| **Publication Fees / APCs** | Article processing charges, waivers, discounts |
| **Open Access Policy** | License types (CC BY, etc.), self-archiving rights |
| **Data Availability Statement** | Requirements for sharing research data |
| **Preprints** | Policy on preprint servers, preprint linking |
| **Calls for Papers** | Active special issue or themed collection calls |
| **Editorial Policies** | Peer review model, editorial decision criteria, appeal process |
| **Journal Metrics / Impact** | Impact factor, CiteScore, altmetrics, h-index |
| **Staff / Editors** | Journal staff, editorial team roles |
| **Subscribe / Alerts** | Email alerts, RSS feeds, newsletter signup |
| **Careers / Jobs** | Academic job listings (Nature Careers model) |
| **Collections / Special Issues** | Thematic article groupings |
| **Subject Areas / Browse by Subject** | Taxonomy-based browsing |

---

## 2. Author-Facing Features

### Submission Workflow

Observed across PLOS ONE, Nature, Springer Nature:

1. **Format-free initial submission** — PLOS ONE waives formatting requirements until provisional acceptance; authors upload manuscript + supplementary files.
2. **Author information capture** — Names, emails, affiliations, ORCID iDs, author order, corresponding author designation, author contributions.
3. **Manuscript file upload** — Main manuscript (PDF/Word/LaTeX), figures, tables, supporting information, supplementary files.
4. **Cover letter / comments to editor** — Optional free-text field.
5. **Suggested reviewers / excluded reviewers** — Optional fields for recommending or declining specific reviewers.
6. **Competing interests declaration** — Required field per author.
7. **Ethics statements** — Human/animal subject approval, funding disclosure, data availability.
8. **Pre-submission inquiry** — Optional query to editor before full submission.
9. **Track submission status** — Dashboard showing DRAFT → SUBMITTED → IN REVIEW → DECISION → REVISION → ACCEPTED → PUBLISHED.
10. **Revise and resubmit** — Upload new manuscript version with point-by-point response to reviewers.
11. **Withdraw submission** — Option to withdraw before final decision.
12. **Publication fee payment** — Pay APC after acceptance (not before), invoice/receipt generation.

### Author Account

- Register / log in / reset password
- Profile management (name, email, affiliation, ORCID)
- Submission history and status
- Payment history and receipts
- Published articles and citations
- Notification preferences (email vs in-app)

---

## 3. Reviewer-Facing Features

- Reviewer dashboard with assigned manuscripts
- Accept / decline review invitation
- Declare conflict of interest
- Submit structured review report (rating, comments for authors, confidential comments for editors)
- Recommendation: accept / minor revision / major revision / reject
- Review deadline tracking
- Access only to assigned manuscripts (not unassigned)
- Reviewer guidelines and training resources

---

## 4. Editor-Facing Features

- View and manage all submissions
- Initial screening (desk reject vs send to review)
- Assign and reassign reviewers
- Track review progress and deadlines
- Request revisions
- Evaluate reviewer feedback
- Issue editorial decision (accept / revise / reject)
- Approve final manuscript for publication
- Manage editorial board and staff
- View confidential reviewer comments (restricted to editors/admins)

---

## 5. Reader-Facing Features

### Article Consumption

- **Article metadata display** — Title, authors, affiliations, abstract, keywords, DOI, publication date, journal, volume, issue, pages.
- **HTML full text** — Read article in browser with clean typography.
- **PDF download** — Downloadable PDF of the article.
- **Supplemental materials** — Downloadable data, code, figures, videos.
- **Citation export** — BibTeX, RIS, EndNote, plain text citation formats.
- **DOI link** — Persistent, resolvable DOI for each article.
- **Altmetric badges** — Social media and policy document mentions (Nature).
- **Related articles** — "You may also like" recommendations.
- **Article collections** — Thematic groupings of articles.
- **Current issue browsing** — Table of contents by issue.
- **Archive browsing** — By volume, year, issue.
- **Subject browsing** — By research area/taxonomy.
- **Advanced search** — Boolean, phrase, field-specific search (title, author, abstract).
- **Search within article** — Find terms inside long documents.
- **RSS feeds / email alerts** — New issue or new article notifications.
- **Save research / bookmarks** — Personal saved articles list (Nature).
- **Share to social media** — Twitter/X, Facebook, LinkedIn, email.
- **Print article** — Print-friendly version.

### Navigation & Design Patterns

- **Persistent top navigation** — Home, About, Current Issue, Archives, Submit, Editorial Board, Contact.
- **Sticky header** — Navigation remains visible on scroll.
- **Footer with key links** — ISSN, publisher, privacy, terms, accessibility, contact.
- **ISSN / publisher info in footer** — Credibility signal.
- **Mobile-responsive layout** — Readable and functional on phones/tablets.
- **Fast page load** — Optimized images, minimal scripts.
- **Accessibility (WCAG 2.1 AA)** — Color contrast, keyboard navigation, ARIA labels, focus indicators.
- **Clean typography** — Sans-serif for headings, serif or sans-serif for body; consistent font scale.
- **Whitespace and uncluttered layout** — Content first, decoration second.
- **Consistent article formatting** — Same metadata layout across all articles.

---

## 6. Administrator-Facing Features

- Manage users and roles (student, reviewer, editor, admin)
- Manage journal settings (name, description, fees, currency)
- Manage research categories
- Configure publication fees
- View and manage submissions
- Review payment records and transactions
- Manage publication records (published articles, PDFs)
- View reports and audit logs
- Manage operational settings
- Backup verification and disaster recovery drills
- CI/CD pipeline for testing and deployment

---

## 7. Technical / Platform Features

| Feature | Description |
|---------|-------------|
| **Authentication** | Registration, login, logout, email verification, password recovery, OAuth (Google) |
| **Authorization** | Role-based access control enforced server-side |
| **Database** | PostgreSQL with Prisma ORM, version-controlled migrations |
| **File storage** | Private object storage for manuscripts, signed download links |
| **Payments** | Razorpay / Cashfree (India-focused), test mode, webhook verification, idempotent processing |
| **Email** | Transactional emails (Resend or similar) for decisions, review invitations, status changes |
| **Search** | Full-text search across articles, authors, keywords |
| **DOI registration** | Crossref DOI for published articles (future feature) |
| **Plagiarism detection** | Integration with similarity-checking tools (future feature) |
| **Audit logs** | Editorial and financial operation logging |
| **CI/CD** | GitHub Actions for testing, building, deployment |
| **Analytics** | Download counts, citation tracking, altmetrics (future feature) |

---

## 8. Design Principles (from Research)

### Credibility & Trust
- Design supports content, never competes with it
- Clean, uncluttered layouts prioritizing legibility
- Consistent typography and spacing across pages
- Display ISSN, publisher name, indexing status accurately (not aspirationally)
- Editorial board names/affiliations prominently displayed (credibility signal)

### Navigation & Information Architecture
- Minimize clicks between visitor goal and satisfying page
- Core navigation: Home, About, Current Issue, Archives, Submit, Editorial Board, Contact
- Policy pages grouped under "About" or "Policies" section
- Functional site search across titles, authors, keywords

### Article Page Design
- Title, authors, abstract, keywords prominently at top
- DOI links visible and functional
- Citation information easy to copy/export (multiple formats)
- Structured metadata embedded in page (SEO, citation tools)

### Mobile & Performance
- Responsive layouts functional on smaller screens (not just readable)
- Page load performance affects bounce rate and SEO
- Avoid excessive unoptimized images, heavy scripts, bloated templates

### Common Mistakes to Avoid
- Burying essential pages (aims & scope, author guidelines, submission) several clicks deep
- Inconsistent article page formatting between articles
- Dense, unformatted text blocks for policy pages (hard to scan)
- Neglecting mobile responsiveness
- Outdated editorial board listings, broken links, stale "current issue" pages

---

## 9. Recommended Page Structure for research-website

Based on the research above, here is the suggested page inventory for the initial single-journal release:

### Public Pages
1. **Home** — Journal name, aims summary, call for papers, submit CTA
2. **About** — Journal mission, ISSN, publisher, contact
3. **Aims & Scope** — Subject focus, article types accepted
4. **Editorial Board** — Editor-in-chief, associate editors, editorial board members
5. **Author Guidelines** — Submission requirements, formatting, file types, ethics
6. **Reviewer Guidelines** — Review process, criteria, confidential comments
7. **Publication Ethics** — COPE-aligned policies, corrections, retractions
8. **Peer Review Policy** — Review model, timeline, decision criteria
9. **Publication Charges** — APCs, waivers, payment process
10. **Current Issue** — Latest issue table of contents
11. **Archives** — Historical issues by volume/year
12. **Search** — Site-wide article search
13. **Contact** — Editorial office contact form

### Author Pages (Authenticated)
14. **Author Dashboard** — Submission status, history, payments
15. **Submit Manuscript** — Upload form, author info, ethics declarations
16. **My Submissions** — List of submissions with status
17. **Revision Upload** — Upload revised manuscript, response to reviewers

### Editor Pages (Authenticated)
18. **Editor Dashboard** — All submissions, screening, reviewer assignment
19. **Editorial Decision** — Issue accept/reject/revise decision

### Reviewer Pages (Authenticated)
20. **Reviewer Dashboard** — Assigned manuscripts, review submission

### Admin Pages (Authenticated)
21. **Admin Dashboard** — Users, journals, fees, payments, audit logs

---

## 10. Sources

- PLOS ONE: https://journals.plos.org/plosone/
- Nature: https://www.nature.com/
- Springer Nature Link: https://link.springer.com/journals
- IEEE Xplore: https://ieeexplore.ieee.org/
- ACM Digital Library: https://dl.acm.org/
- ScholarJMS Journal Website Design Best Practices: https://scholarjms.com/blog/journal-website-design
- Scholastica HQ Publishing Features: https://scholasticahq.com/publishing-features

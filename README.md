# ShivAstra System — B2B Sales Matching Platform

**A full-stack SaaS platform by ShivAstra System for capturing B2B business demand and supply requirements, verifying business profiles, and coordinating complementary partner matches — bundled with a reusable CMS, Page Builder, Blog, and RBAC portals.**

![Next.js](https://img.shields.io/badge/Next.js-16.5.3-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169e1?logo=postgresql)
![Prisma](https://img.shields.io/badge/Prisma-5.22.0-2d3748?logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![Edition](https://img.shields.io/badge/Edition-Proprietary_Public_Developer_Demo-amber)

> **Official Repository:** `https://github.com/ShivAstraSystem-Com/shiv-astra-b2b-sales-matching-platform`  
> **Copyright © 2026 ShivAstra System. All rights reserved.**  
> This Public Developer Edition uses **synthetic demo data only** and contains **no production data, no private API keys, and no external deployment credentials**. No open-source license is currently granted — see [COPYRIGHT.md](COPYRIGHT.md), [LICENSE.PROPOSAL.md](LICENSE.PROPOSAL.md), and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

![ShivAstra Public Homepage — Local Demo Environment](docs/screenshots/01-homepage.png)

---

## Table of Contents

- [What is ShivAstra?](#what-is-shivastra)
- [How the Matching Concept Works (Real Example)](#how-the-matching-concept-works-real-example)
- [B2B Demand-Supply Matching Workflow](#b2b-demand-supply-matching-workflow)
- [Core Application Screenshots](#core-application-screenshots)
- [Admin, Master Admin & Team Portal Screenshots](#admin-master-admin--team-portal-screenshots)
- [CMS & Content Creation Screenshots](#cms--content-creation-screenshots)
- [Feature Implementation Status](#feature-implementation-status)
- [System Architecture & Diagrams](#system-architecture--diagrams)
- [Technology Stack](#technology-stack)
- [Project Folder Structure](#project-folder-structure)
- [Quick Start (Docker Demo — One Command)](#quick-start-docker-demo--one-command)
- [Local Installation (Without Docker)](#local-installation-without-docker)
- [Demo Login Credentials](#demo-login-credentials)
- [Testing & Quality Commands](#testing--quality-commands)
- [Security Information](#security-information)
- [Known Limitations & Roadmap](#known-limitations--roadmap)
- [Documentation Index](#documentation-index)
- [FAQ](#faq)
- [Contributing](#contributing)
- [License and Copyright](#license-and-copyright)

---

## What is ShivAstra?

**ShivAstra** is a **B2B sales matching and business demand-supply platform** built with Next.js App Router, TypeScript, Prisma, and PostgreSQL. Businesses submit structured profiles covering both:

1. **Supply** — the products or services they sell.
2. **Demand** — the products or services they need to source (one-time, recurring, or both).

Reviewers in the **Admin Portal** and **Team Portal** verify submissions, search internal leads and profiles, manage match status timelines, and coordinate partner introductions. Alongside the core matching workflow, the repository preserves reusable supporting modules for a dynamic **CMS & Page Builder**, **Blog & Authors**, **SEO**, **Media Library**, **Lead CRM**, and optional **AI / Voice / Payment / Webhook** adapters.

---

## How the Matching Concept Works (Real Example)

Using two **fictional** companies seeded in Local Demo Mode:

| Company (Synthetic) | Supplies (Sells) | Requires (Needs to Buy) |
| --- | --- | --- |
| **Northstar Accounting Services** (Bengaluru) | Accounting, Bookkeeping, GST Compliance | Computer Hardware, Office Laptops, Networking Setup |
| **PixelPoint Office Hardware** (Bengaluru) | Computer Hardware, Office Laptops, Networking Setup | Accounting, Bookkeeping, GST Compliance |

**Northstar** can fulfill **PixelPoint's** accounting need while **PixelPoint** can fulfill **Northstar's** hardware need. Two additional fictional pairs (Pune: packaging ↔ freight; Mumbai: digital content ↔ HR/payroll) are seeded to demonstrate multi-status review workflows (`NEW`, `IN_REVIEW`, `VERIFIED`, `MATCH_SHARED`).

> **Truthful Implementation Status:** Current match discovery uses **manual keyword search** (`searchInternalMatches`) and human-verified workflow curation. An automated bidirectional scoring/reverse-matching algorithm is **planned** (not yet implemented).

---

## B2B Demand-Supply Matching Workflow

```mermaid
flowchart LR
    Intake["7-Step Form (/forms/sales) [Implemented]"] --> DB["SalesFormSubmission (NEW) [Implemented]"]
    DB --> Review["Admin / Team Review (/admin/sales-forms, /team/sales-match) [Implemented]"]
    Review --> Search["Manual Keyword Search (searchInternalMatches) [Implemented]"]
    Review -.->|"Not yet built"| AutoMatch["Automated Bidirectional Matching & Scoring [Planned]"]
    Search --> Status["Status Updates & Activity Timeline [Implemented]"]
    Status --> Proposal["sendMatchProposal Logs Activity [Mock / Workflow Log]"]
    Status --> Email["sendSalesEmail (SMTP / SENT DEMO) [Demo-Simulated]"]
```

---

## Core Application Screenshots

All screenshots below are **real captures from the running local Demo Environment** (`1440×900`, synthetic records only — see [docs/SCREENSHOT_INVENTORY.md](docs/SCREENSHOT_INVENTORY.md)).

| B2B Requirement Intake (Step 1 — Business Basics) | Sourcing Requirements (Step 3 — Demand) |
| :---: | :---: |
| ![7-step B2B Sales Requirement Form — Business Basics](docs/screenshots/03-sales-requirement-form.png) | ![7-step B2B Sales Requirement Form — Sourcing Requirements](docs/screenshots/04-demand-supply-submission.png) |
| Route: [`/forms/sales`](docs/SALES_MATCHING_WORKFLOW.md) (Public) | Route: [`/forms/sales`](docs/SALES_MATCHING_WORKFLOW.md) (Public) |

| Sales Matching KPI Dashboard | Business Profile & Offerings / Needs Detail |
| :---: | :---: |
| ![Sales Matching Dashboard with KPI cards and pipeline](docs/screenshots/05-sales-matching-dashboard.png) | ![Business profile showing Northstar supply and demand](docs/screenshots/02-business-profile.png) |
| Route: `/admin/sales-forms` (`ADMIN` / `SUPER_ADMIN`) | Route: `/admin/sales-forms/demo-sub-northstar` (`ADMIN`) |

| Sales Spreadsheet View (Inline Edit & Export) | Lead Management CRM |
| :---: | :---: |
| ![Sales Spreadsheet View with overdue and activity metrics](docs/screenshots/16-sales-spreadsheet-view.png) | ![Leads Management CRM with synthetic leads](docs/screenshots/06-lead-management.png) |
| Route: `/admin/sales-forms/excel` (`ADMIN`) | Route: `/admin/leads` (`ADMIN`) |

---

## Admin, Master Admin & Team Portal Screenshots

| Admin Login (Local Demo Only) | Admin Matches List |
| :---: | :---: |
| ![Admin Portal Login screen](docs/screenshots/07-admin-login.png) | ![Admin Matches List showing 6 fictional companies](docs/screenshots/08-admin-dashboard.png) |
| Route: [`/admin/login`](docs/AUTHENTICATION_AND_RBAC.md) (Public, non-prod only) | Route: `/admin/sales-forms/matches` (`ADMIN`) |

| Master Admin Command Center (`SUPER_ADMIN`) | Team Member Portal (`TEAM`) |
| :---: | :---: |
| ![Master Admin Command Center in Local Demo Mode](docs/screenshots/09-master-admin-dashboard.png) | ![Team Member Portal scoped to permitted modules](docs/screenshots/10-team-portal.png) |
| Route: `/admin/settings` (`SUPER_ADMIN`) | Route: `/team` (`TEAM`) |

| Team Access & RBAC Management | SEO & Performance Hub |
| :---: | :---: |
| ![Team Access Management showing sales.demo permissions](docs/screenshots/11-team-management.png) | ![SEO and Performance Hub with zeroed demo metrics](docs/screenshots/15-seo-settings.png) |
| Route: `/admin/team-access` (`SUPER_ADMIN`) | Route: `/admin/seo` (`SUPER_ADMIN`) |

---

## CMS & Content Creation Screenshots

Reusable CMS, Page Builder, Blog V2, Media Library, and SEO modules are retained as supporting platform features with all real private content replaced by synthetic examples (see [docs/CMS_AND_CONTENT_MODULES.md](docs/CMS_AND_CONTENT_MODULES.md)).

| Visual Page Builder | CMS Pages Manager |
| :---: | :---: |
| ![Visual Page Builder showing Hero, Process, and FAQ sections](docs/screenshots/12-cms-page-builder.png) | ![CMS Pages Manager listing synthetic demo pages](docs/screenshots/18-cms-pages-list.png) |
| Route: `/admin/pages/demo-page-home/builder` (`ADMIN`) | Route: `/admin/pages` (`ADMIN`) |

| Blog Management (`ADMIN`) | Public Blog Listing |
| :---: | :---: |
| ![Blog Management showing 2 synthetic published posts](docs/screenshots/14-blog-management.png) | ![Public Blog listing page](docs/screenshots/17-public-blog.png) |
| Route: `/admin/blog` (`ADMIN`) | Route: `/blog` (Public) |

| Media Library (Clean Empty State — No Private Uploads) |
| :---: |
| ![Media Library empty state with Scan & Sync and Upload controls](docs/screenshots/13-media-library.png) |
| Route: `/admin/media` (`ADMIN`) |

---

## Feature Implementation Status

| Capability | Status | Notes |
| --- | --- | --- |
| 7-Step B2B Requirement Intake Form (`/forms/sales`) | **Implemented** | LocalStorage draft persistence, step validation, consent checkboxes |
| Sales Match Admin & Spreadsheet Workflow | **Implemented** | KPIs, filters, status updates, assignments, bulk edit/delete, `xlsx` export |
| Manual Match Search (`searchInternalMatches`) | **Implemented** | Case-insensitive substring search across `Lead` & `SalesFormSubmission` |
| Automated Complementary Reverse-Matching Algorithm | **Planned** | Not implemented yet; manual curation is used |
| Match Proposal Outbound Dispatch (`sendMatchProposal`) | **Mock / Workflow Log** | Updates status & logs `SalesMatchActivity`; real dispatch stubbed |
| Team Portal RBAC (`/team/*`) | **Implemented** | Bcrypt auth, lockout counters, DB-verified module permissions |
| Admin & Master Admin RBAC (`/admin/*`) | **Implemented (Demo Login + CF Access)** | Password login strictly non-production `DEMO_MODE`; prod uses `TRUST_CLOUDFLARE_ACCESS` |
| Dynamic CMS & Page Builder | **Implemented** | DB-backed pages, version snapshots, section registry & renderer |
| Blog V2, Authors, Topics & RSS | **Implemented** | Editorial statuses, related posts, view counter, sanitized Markdown |
| Media Library (Local / Optional R2) | **Implemented** | MIME/size allowlist & path-traversal protection |
| Lead CRM & Contact Form | **Implemented** | Lead deduplication/merge by email/phone, Turnstile support |
| Email Auto-Replies & Sales Templates | **Implemented (Simulated in Demo)** | Nodemailer SMTP when configured; `SENT (DEMO)` in Demo Mode |
| Payment Gateways | **Partial / Simulated in Demo** | Razorpay order + HMAC verified; Cashfree/Stripe/PhonePe stubbed |
| AI Assistant / Site Guide | **Implemented (Simulated in Demo)** | Multi-provider router; Demo Mode returns labeled mock responses |
| ElevenLabs Voice TTS/STT | **Optional / Disabled in Demo** | Rate-limited proxy routes return `503` in Demo Mode |
| Google Reviews API Route | **Mock** | `/api/google-reviews` returns hardcoded preview reviews |
| Webinar & Referral Actions | **Mock** | In-memory arrays in `app/actions/marketing-actions.ts` |

See [docs/FEATURE_MATRIX.md](docs/FEATURE_MATRIX.md) for details.

---

## System Architecture & Diagrams

Full diagram set (including request flow, RBAC flow, and external integrations): [docs/SYSTEM_ARCHITECTURE.md](docs/SYSTEM_ARCHITECTURE.md).

### Application Architecture

```mermaid
flowchart TD
    Browser["Client Browser (Public / Admin / Team)"] --> MW["middleware.ts (RBAC, Path Blocks, x-pathname)"]
    MW -->|Public| Pub["app/(public)/* (CMS, Blog, /forms/sales, /contact)"]
    MW -->|"/admin/* (JWT or CF Access)"| Admin["app/admin/* (ADMIN / SUPER_ADMIN)"]
    MW -->|"/team/* (TEAM_SESSION JWT)"| Team["app/team/(portal)/* (Module-Scoped TEAM)"]
    MW -->|"/api/admin/* (SUPER_ADMIN)"| AdminAPI["app/api/admin/*"]
    MW -->|"/api/webhooks/*"| Hooks["app/api/webhooks/* (timingSafeEqual)"]
    MW -->|"/preview, /draft, /test, /temp"| Block["404 Not Found"]

    Pub --> Actions["Server Actions (app/actions/*)"]
    Admin --> Actions
    Team --> Actions

    Actions --> Auth["lib/admin-auth.ts & lib/demo-mode.ts"]
    Auth --> Prisma["Prisma Client (lib/generated/prisma-client)"]
    AdminAPI --> Prisma
    Hooks --> Prisma
    Prisma --> DB[("PostgreSQL 15+")]
```

### Database Relationship Diagram

```mermaid
erDiagram
    User ||--o{ SalesFormSubmission : assignedTo
    TeamUser ||--o{ SalesFormSubmission : assignedToTeam
    TeamUser ||--o{ TeamPermission : has
    TeamUser ||--o{ TeamAuditLog : writes
    SalesFormSubmission ||--o{ SalesMatchActivity : tracks
    Lead ||--o{ ContactSubmission : logs
    Lead ||--o{ ChatConversation : links
    Lead ||--o{ VoiceSession : links
    Page ||--o{ Section : contains
    Page ||--o{ PageVersion : snapshots
    Page ||--o{ SearchIndex : indexedIn
    Author ||--o{ BlogPost : writes
    Topic ||--o{ BlogPost : categorizes
```

---

## Technology Stack

| Layer | Technology (Verified Versions) |
| --- | --- |
| Framework | Next.js `16.5.3` (App Router, `standalone`) |
| UI Library | React `19.2.3`, Tailwind CSS `4`, `lucide-react` `0.562.0` |
| Language | TypeScript `5` |
| Database & ORM | PostgreSQL (`15-alpine` in Docker demo), Prisma `5.22.0` |
| Auth & Crypto | `jose` `6.1.3` (HS256 JWT), `bcrypt` `6.0.0`, Node `crypto` |
| Data & UI Utils | `xlsx`, `date-fns`, `recharts`, `react-markdown`, `qrcode.react`, `@dnd-kit/*` |
| Optional Adapters | `@aws-sdk/client-s3` (R2), `nodemailer`, `googleapis`, `@google/generative-ai`, `react-turnstile` |

See [docs/TECHNOLOGY_STACK.md](docs/TECHNOLOGY_STACK.md).

---

## Project Folder Structure

```text
shiv-astra-web-public-release/
├── app/                   # Next.js App Router pages, Server Actions, API routes
├── components/            # UI components, admin tables, section registry & DemoModeBanner
├── lib/                   # Auth, RBAC, demo guards, rate limiting, Prisma, adapters
├── prisma/                # schema.prisma, migrations/, seed-demo.ts
├── public/                # Safe SVGs and placeholder images (no private uploads)
├── scripts/               # Safe CLI utilities & demo-start.sh
├── tests/                 # Security & demo-guard unit tests (node --test)
├── docs/                  # Audit, business, technical docs & docs/screenshots/
├── .github/               # Verify-only CI workflow, Dependabot, Issue/PR templates
├── Dockerfile             # Self-hosted multi-stage standalone build
├── Dockerfile.demo        # Isolated local demo image
├── docker-compose.demo.yml
├── .env.example
└── .env.demo.example
```

---

## Quick Start (Docker Demo — One Command)

Prerequisites: **Docker Desktop / Docker Engine** with Compose v2.

```bash
docker compose -f docker-compose.demo.yml up --build
```

Open **http://localhost:3000** once ready. PostgreSQL is isolated inside Docker and bound to `127.0.0.1:5433` (`shivastra_demo`). All 13 Prisma migrations and `prisma/seed-demo.ts` run automatically.

Stop or reset:
```bash
docker compose -f docker-compose.demo.yml down      # Stop
docker compose -f docker-compose.demo.yml down -v   # Stop & wipe demo volume
```

---

## Local Installation (Without Docker)

Prerequisites: **Node.js 20+** (verified on `v24.12.0`), `npm`, and local **PostgreSQL 15+** with a database whose name includes `demo` or `test` (e.g., `shivastra_demo`).

```bash
cp .env.demo.example .env
# Edit DATABASE_URL in .env to match your local PostgreSQL instance
npm ci
npx prisma generate
npx prisma migrate deploy
npm run demo:seed
npm run dev
```

See [docs/INSTALLATION.md](docs/INSTALLATION.md) and [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md).

---

## Demo Login Credentials

> **LOCAL DEMO ENVIRONMENT ONLY.** Created by `prisma/seed-demo.ts` (bcrypt-hashed) and **refused when `NODE_ENV=production`**. Never use these in production.

| Portal | URL | Login / Email | Password | Role / Permissions |
| --- | --- | --- | --- | --- |
| **Demo Admin** | `/admin/login` | `admin.demo@example.test` | `DemoAdmin-Local-Only-2026!` | `ADMIN` (Sales Matches, Forms, Leads, CMS, Blog, Media) |
| **Demo Master Admin** | `/admin/login` | `master.demo@example.test` | `DemoMaster-Local-Only-2026!` | `SUPER_ADMIN` (All Admin + Config & Monitoring) |
| **Demo Team Member** | `/team/login` | `sales.demo` | `DemoTeam-Local-Only-2026!` | `TEAM` (`sales_match`, `forms_manager`, `leads`, `email_logs`) |

See [docs/LOCAL_DEMO_GUIDE.md](docs/LOCAL_DEMO_GUIDE.md).

---

## Testing & Quality Commands

```bash
npm test          # Security & demo-guard unit tests (node --test)
npm run typecheck # TypeScript checks (tsc --noEmit)
npm run lint      # ESLint checks
npm run build     # Next.js production build check
```

See [docs/TESTING_GUIDE.md](docs/TESTING_GUIDE.md).

---

## Security Information

This Public Developer Edition removes hardcoded JWT secrets, enforces server-side RBAC across `/admin/*`, `/team/*`, `/api/admin/*`, and sensitive Server Actions, adds timing-safe webhook verification, fixes Turnstile bypass/fail-open behavior, mitigates stored XSS (`rehypeRaw` removed), migrates shell commands to `execFile`, adds rate limiting, and isolates Demo Mode from production. See [SECURITY.md](SECURITY.md) and [docs/SECURITY_RELEASE_REPORT.md](docs/SECURITY_RELEASE_REPORT.md).

---

## Known Limitations & Roadmap

- Automated complementary demand-supply matching algorithm with scoring (**Planned**).
- Live outbound email/WhatsApp dispatch inside `sendMatchProposal` (**Currently logs workflow only**).
- Complete Cashfree/Stripe/PhonePe checkout & webhook verification (**Currently Razorpay only**).
- Consolidate `AiSettings` and `AgentSettings` tables and replace mock `/api/google-reviews` & `marketing-actions.ts`.
- Production password admin login intentionally disabled — use Cloudflare Access (`TRUST_CLOUDFLARE_ACCESS=true`) or add an OIDC provider.

See [docs/KNOWN_LIMITATIONS.md](docs/KNOWN_LIMITATIONS.md).

---

## Documentation Index

| Document | Purpose |
| --- | --- |
| [docs/BUSINESS_OVERVIEW.md](docs/BUSINESS_OVERVIEW.md) | B2B demand-supply concept & MSME use cases |
| [docs/PRODUCT_OVERVIEW.md](docs/PRODUCT_OVERVIEW.md) | Modules, portals, and user journeys |
| [docs/SALES_MATCHING_WORKFLOW.md](docs/SALES_MATCHING_WORKFLOW.md) | 7-step intake, manual matching & activity workflow |
| [docs/SCREENSHOT_INVENTORY.md](docs/SCREENSHOT_INVENTORY.md) | Screenshot routes, roles, privacy review |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Next.js application architecture |
| [docs/SYSTEM_ARCHITECTURE.md](docs/SYSTEM_ARCHITECTURE.md) | All 6 Mermaid system/ER/RBAC/integration diagrams |
| [docs/FRONTEND_PAGE_GUIDE.md](docs/FRONTEND_PAGE_GUIDE.md) | Complete route guide & Demo Mode status |
| [docs/CMS_AND_CONTENT_MODULES.md](docs/CMS_AND_CONTENT_MODULES.md) | CMS, Page Builder, Blog & Media retention notes |
| [docs/FEATURE_MATRIX.md](docs/FEATURE_MATRIX.md) | Implemented vs partial vs mock vs planned |
| [docs/DATABASE_ARCHITECTURE.md](docs/DATABASE_ARCHITECTURE.md) | Database ER & model overview |
| [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md) | API route handlers & auth requirements |
| [docs/AUTHENTICATION_AND_RBAC.md](docs/AUTHENTICATION_AND_RBAC.md) | Auth, lockout, and role boundaries |
| [docs/INSTALLATION.md](docs/INSTALLATION.md) | Docker & non-Docker setup |
| [docs/LOCAL_DEMO_GUIDE.md](docs/LOCAL_DEMO_GUIDE.md) | Demo walkthrough & reset guide |
| [docs/ENVIRONMENT_VARIABLES.md](docs/ENVIRONMENT_VARIABLES.md) | Full env var reference |
| [docs/DATABASE_SETUP.md](docs/DATABASE_SETUP.md) | Migrations & guarded seeding |
| [docs/TESTING_GUIDE.md](docs/TESTING_GUIDE.md) | Automated & manual QA checks |
| [docs/DEPLOYMENT_OVERVIEW.md](docs/DEPLOYMENT_OVERVIEW.md) | Self-hosting checklist |
| [docs/EXTERNAL_INTEGRATIONS.md](docs/EXTERNAL_INTEGRATIONS.md) | Optional third-party integrations |
| [docs/KNOWN_LIMITATIONS.md](docs/KNOWN_LIMITATIONS.md) | Honest limitations |
| [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) | Common issues & fixes |
| [docs/SECURITY_RELEASE_REPORT.md](docs/SECURITY_RELEASE_REPORT.md) | Security hardening report |
| [docs/DEPENDENCY_AUDIT.md](docs/DEPENDENCY_AUDIT.md) | Verified dependencies & `npm audit` summary |
| [docs/CONTRIBUTOR_GUIDE.md](docs/CONTRIBUTOR_GUIDE.md) | Contributor conventions |

---

## FAQ

**What is B2B sales matching?**  
A structured process for pairing businesses whose offerings (supply) align with other businesses' active procurement or service needs (demand).

**Can I run this locally without API keys?**  
Yes. `docker compose -f docker-compose.demo.yml up --build` starts a fully isolated PostgreSQL demo with synthetic records and mocked integrations.

**Where is the GitHub social preview asset?**  
Prepared at `docs/screenshots/github-social-preview.png` (`1280×640`) for manual upload in GitHub Repository Settings.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

---

## License and Copyright

**Copyright © 2026 ShivAstra System. All rights reserved.**

This repository is a **proprietary Public Developer Edition** owned by **ShivAstra System**. No MIT, Apache, or other open-source license is granted. A draft proprietary evaluation license is provided for owner/legal review.

- [LICENSE](LICENSE) — Draft ShivAstra System Proprietary Evaluation License (pending owner & legal approval)
- [COPYRIGHT.md](COPYRIGHT.md) — Ownership statement & scope
- [LICENSE.PROPOSAL.md](LICENSE.PROPOSAL.md) — Summary of proposed evaluation policy
- [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) — Third-party library licenses and attributions

GitHub's Terms of Service independently apply to public repository viewing and forking on GitHub. Commercial use, redistribution, or derivative commercial products require prior written authorization from **ShivAstra System**.

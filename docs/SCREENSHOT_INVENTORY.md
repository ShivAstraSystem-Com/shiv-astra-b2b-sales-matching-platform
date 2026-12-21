# Screenshot Inventory

All UI screenshots were captured directly from the live **isolated local Demo Environment** (`http://localhost:3000`, `DEMO_MODE=true`, synthetic seed data) at `1440×900` desktop resolution using headless Google Chrome on `2026-12-21`. The Next.js dev-mode floating indicator overlay (`nextjs-portal`) was hidden during capture; no application UI content was altered or fabricated.

| Filename | Actual Route | Description | User Role | Capture Date | Privacy Review |
| --- | --- | --- | --- | --- | --- |
| `01-homepage.png` | `/` | Public CMS homepage with `DEMO MODE` banner, hero, and navigation | Public | 2026-12-21 | PASS (synthetic data only) |
| `02-business-profile.png` | `/admin/sales-forms/demo-sub-northstar` | Business profile detail showing Northstar Accounting Services offerings (supply), requirements (demand), and workflow actions | `ADMIN` | 2026-12-21 | PASS (`@example.test`, `+91 0000000101`) |
| `03-sales-requirement-form.png` | `/forms/sales` (Step 1) | 7-step B2B Sales Requirement intake form — Business Basics | Public | 2026-12-21 | PASS (empty form) |
| `04-demand-supply-submission.png` | `/forms/sales` (Step 3) | 7-step B2B intake form — Sourcing Requirements (Demand) | Public | 2026-12-21 | PASS (empty form) |
| `05-sales-matching-dashboard.png` | `/admin/sales-forms` | Sales Dashboard KPIs & pipeline table with 6 fictional B2B companies | `ADMIN` | 2026-12-21 | PASS (synthetic data only) |
| `06-lead-management.png` | `/admin/leads` | Leads Management CRM with 2 synthetic leads | `ADMIN` | 2026-12-21 | PASS (`@example.test`, `+91 00000002xx`) |
| `07-admin-login.png` | `/admin/login` | Admin Portal login screen (no password populated) | Public | 2026-12-21 | PASS (placeholder email only) |
| `08-admin-dashboard.png` | `/admin/sales-forms/matches` | Admin Matches List showing Northstar ↔ PixelPoint, Pune, and Mumbai pairs | `ADMIN` | 2026-12-21 | PASS (synthetic data only) |
| `09-master-admin-dashboard.png` | `/admin/settings` | Master Admin Command Center (reflects `ENV: LOCAL DEMO`) | `SUPER_ADMIN` | 2026-12-21 | PASS (no secrets/keys) |
| `10-team-portal.png` | `/team` | Team Member Portal dashboard showing module-scoped permissions | `TEAM` | 2026-12-21 | PASS (synthetic `Demo Sales Reviewer`) |
| `11-team-management.png` | `/admin/team-access` | Master Admin Team Access & RBAC management | `SUPER_ADMIN` | 2026-12-21 | PASS (`sales.demo` only) |
| `12-cms-page-builder.png` | `/admin/pages/demo-page-home/builder` | Visual CMS Page Builder showing Hero, Process, and FAQ sections | `ADMIN` | 2026-12-21 | PASS (synthetic homepage) |
| `13-media-library.png` | `/admin/media` | Media Library UI (clean empty state; private uploads excluded) | `ADMIN` | 2026-12-21 | PASS (zero private files) |
| `14-blog-management.png` | `/admin/blog` | Blog V2 Management showing 2 synthetic published articles | `ADMIN` | 2026-12-21 | PASS (synthetic editorial) |
| `15-seo-settings.png` | `/admin/seo` | SEO & Performance Hub (GA4/Meta zeros; external keys disabled in Demo) | `SUPER_ADMIN` | 2026-12-21 | PASS (no tracking IDs) |
| `16-sales-spreadsheet-view.png` | `/admin/sales-forms/excel` | Sales Spreadsheet View with overdue/activity stats & export button | `ADMIN` | 2026-12-21 | PASS (synthetic data only) |
| `17-public-blog.png` | `/blog` | Public Blog listing displaying 2 synthetic articles | Public | 2026-12-21 | PASS (synthetic content) |
| `18-cms-pages-list.png` | `/admin/pages` | CMS Pages Manager listing 3 synthetic pages | `ADMIN` | 2026-12-21 | PASS (synthetic pages) |
| `github-social-preview.png` | Generated HTML (`1280×640`) | GitHub Social Preview banner concept for manual upload in repo Settings | N/A | 2026-12-21 | PASS (no fake stats/logos) |

## Notes on Pages Not Captured Separately
- **Separate public self-service Business Profile / Registration page:** Not implemented in the current codebase. Businesses submit profiles via `/forms/sales`, and reviewers inspect business profiles at `/admin/sales-forms/[id]` (captured as `02-business-profile.png`).
- **Automated Match Scoring / Algorithm Visualization page:** Not implemented in the current codebase; documented truthfully under Roadmap and Mermaid diagrams.
- **Database ER diagram visualization page:** Not a UI route in the app; provided as a Mermaid ER diagram in `README.md` and `docs/DATABASE_ARCHITECTURE.md`.
- **Backup Restore / Payment Checkout live execution screens:** Intentionally disabled/simulated in Demo Mode to prevent destructive operations or external transactions.

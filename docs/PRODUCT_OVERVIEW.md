# Product Overview

ShivAstra consists of four connected areas:

1. **Public Web & Intake Portal (`app/(public)/`):** Dynamic CMS-driven landing pages, blog, search, contact form, and the 7-step B2B requirement form (`/forms/sales`).
2. **Admin Portal (`app/admin/`):**
   - **Standard Admin (`ADMIN`):** Manages Sales Matches, Forms, Leads, WhatsApp overrides, Pages, Page Builder, Media Library, Layout, Sounds, Authors, and Blog Posts.
   - **Master Admin (`SUPER_ADMIN`):** Everything in Standard Admin plus Business Info, Team Access, Integrations, Payments, SEO, Backups, AI Agents, System Logs, and Alerts.
3. **Team Portal (`app/team/`):** Scoped operational portal for reviewers (`TeamUser`) authenticated via bcrypt credentials and DB-enforced module permissions (`sales_match`, `forms_manager`, `leads`, `email_logs`, `whatsapp`).
4. **API & Integration Layer (`app/api/` + `app/actions/`):** Server Actions and rate-limited / secret-verified Route Handlers powering data workflows and optional third-party integrations.

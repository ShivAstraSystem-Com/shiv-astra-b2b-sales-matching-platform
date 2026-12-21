# Frontend Page Inventory

See [FRONTEND_PAGE_GUIDE.md](FRONTEND_PAGE_GUIDE.md) for the complete user-facing route map.

## Classification Summary
- **Category A — Core Product (B2B Sales Matching):** `/forms/sales`, `/admin/sales-forms/*`, `/admin/sales`, `/team/sales-match`, `/admin/leads`, `/team/leads`, `/admin/forms`, `/team/forms`, `/team/email-logs`, `/admin/team-access`, `/admin/login`, `/team/login`.
- **Category B — Supporting Platform (CMS, Blog, SEO, Media):** `/`, `/[...slug]`, `/about`, `/services`, `/services/services`, `/pricing`, `/contact`, `/search`, `/blog`, `/blog/[slug]`, `/blog/rss.xml`, `/authors/[slug]`, `/admin/pages`, `/admin/pages/[id]/builder`, `/admin/pages/[id]/versions`, `/admin/builder`, `/admin/media`, `/admin/layout`, `/admin/blog`, `/admin/blog/[id]`, `/admin/authors`, `/admin/authors/[id]`, `/admin/topics`, `/admin/topics/[id]`, `/admin/seo`, `/admin/business`.
- **Category C — Optional Product Modules:** `/payment`, `/payment-options`, `/admin/payment`, `/admin/integrations`, `/admin/agents`, `/admin/analytics`, `/admin/notifications`, `/admin/backups`, `/admin/sounds`, `/admin/system-logs`, `/admin/whatsapp`, `/admin/settings`.
- **Category D — Private Business Content (Sanitized / Replaced):** Production DB pages, private `public/uploads/*`, real emails/phones/street address — replaced with synthetic demo data and placeholders.
- **Category E — Legacy / Blocked / Placeholder:** `/home` (redirects to `/`), `/preview/*` (404 via middleware), `/builder-preview` (404 via middleware), `/api/google-reviews` (mock), `app/actions/marketing-actions.ts` (mock).

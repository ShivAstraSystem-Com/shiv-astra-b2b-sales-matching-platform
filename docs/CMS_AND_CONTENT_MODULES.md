# CMS and Content Creation Modules

The reusable website content creation modules from the original codebase were **intentionally preserved** in the Public Developer Edition as supporting platform capabilities (`Category B/C`), while all real business information and private uploads were removed.

- **Pages & Versioning (`/admin/pages`):** Hierarchical page CRUD, SEO metadata, publish/draft toggle, and JSON snapshots (`PageVersion`).
- **Visual Page Builder (`/admin/builder`, `/admin/pages/[id]/builder`):** Reorderable section editing backed by `components/section-kit/registry.ts`.
- **Media Library (`/admin/media`):** Local storage (`public/uploads/`) by default or optional Cloudflare R2; enforced MIME allowlist, 10 MB cap, and path-traversal protection.
- **Layout & Theme (`/admin/layout`):** Header/footer navigation and light/dark theme tokens.
- **Blog V2 (`/admin/blog`, `/admin/authors`, `/admin/topics`):** Markdown articles (with `rehypeRaw` removed for XSS protection), author profiles, topic pillars, RSS feed, and anonymous view counting.
- **SEO & Business Info (`/admin/seo`, `/admin/business`):** Meta defaults, `robots.ts`, `sitemap.ts` (normalized & deduplicated).
- **Page Sounds (`/admin/sounds`):** Optional background audio settings (no private MP3 files bundled).

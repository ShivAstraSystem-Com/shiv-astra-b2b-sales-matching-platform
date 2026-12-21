# Content Module Audit

## Retention Policy
Reusable CMS and content creation code is **kept** in the Public Developer Edition so developers and administrators can explore and reuse the full SaaS platform. All private business content, real contact details, and private uploads were replaced with synthetic examples.

| Module | Route(s) | Classification | Decision | Backend / DB |
| --- | --- | --- | --- | --- |
| Dynamic Pages & Hierarchy | `/admin/pages`, `/[...slug]` | B (Supporting) | **Keep** | `Page`, `PageVersion`, `Section`, `SearchIndex` |
| Page Builder & Section Kit | `/admin/builder`, `/admin/pages/[id]/builder` | B (Supporting) | **Keep** | `SectionTemplate`, `components/section-kit/registry.ts` |
| Media Library | `/admin/media` | B (Supporting) | **Keep (Hardened)** | `MediaAsset`, `upload-actions.ts` (local / optional R2) |
| Layout & Theme Settings | `/admin/layout` | B (Supporting) | **Keep** | `HeaderSettings`, `FooterSettings`, `ThemeSettings` |
| Blog, Authors & Topics | `/blog`, `/blog/[slug]`, `/authors/[slug]`, `/admin/blog`, `/admin/authors`, `/admin/topics` | B (Supporting) | **Keep (Hardened)** | `BlogPost`, `Author`, `Topic` (`rehypeRaw` removed) |
| SEO & Business Info | `/admin/seo`, `/admin/business`, `robots.ts`, `sitemap.ts` | B (Supporting) | **Keep (Sanitized)** | `SeoSettings`, `GlobalSettings` |
| Page Sounds | `/admin/sounds` | C (Optional) | **Keep** | `GlobalSoundSettings`, `PageSound` (no private MP3s copied) |
| WhatsApp Button Registry | `/admin/whatsapp` | C (Optional) | **Keep (Sanitized)** | `WhatsAppMessageOverride`, `WhatsAppButtonRegistry` (placeholder phone) |
| Sync Blueprints (`temp_templates`) | `app/actions/admin-sync-actions.ts` | E (Legacy) | **Retained as disabled stub** | `temp_templates/` deleted in original history |

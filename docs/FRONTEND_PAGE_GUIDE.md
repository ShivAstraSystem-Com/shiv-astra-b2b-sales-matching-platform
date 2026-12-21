# Frontend Page & Route Guide

Every active route included in the Public Developer Edition:

| Route | Purpose | Access | Demo Mode Status | Category |
| --- | --- | --- | --- | --- |
| `/` | Dynamic CMS homepage | Public | Working (seeded synthetic sections) | B |
| `/[...slug]` | Published CMS pages | Public | Working (`/about`, `/services`) | B |
| `/about`, `/services`, `/services/services`, `/pricing` | Public informational routes | Public | Working | B |
| `/contact` | Lead & contact form | Public | Working (simulated auto-reply) | A/B |
| `/forms/sales` | 7-step B2B requirement form | Public | Working (saves to demo DB) | A |
| `/search` | Site search backed by `SearchIndex` | Public | Working | B |
| `/blog`, `/blog/[slug]`, `/blog/rss.xml` | Blog listing, sanitized post view, RSS | Public | Working (2 seeded posts) | B |
| `/authors/[slug]` | Public author profile page | Public | Working (`demo-editor`) | B |
| `/payment`, `/payment-options` | Payment UI pages | Public | Simulated / disabled in Demo | C |
| `/admin/login` | Admin & Master Admin sign-in | Public (non-prod Demo) | Working (bcrypt auth) | A |
| `/admin/sales-forms` | Sales Match KPI dashboard | `ADMIN`, `SUPER_ADMIN` | Working | A |
| `/admin/sales-forms/excel` | Spreadsheet view & bulk ops | `ADMIN`, `SUPER_ADMIN` | Working | A |
| `/admin/sales-forms/matches` | Filtered submissions list | `ADMIN`, `SUPER_ADMIN` | Working | A |
| `/admin/sales-forms/[id]` | Submission detail & workflow actions | `ADMIN`, `SUPER_ADMIN` | Working | A |
| `/admin/sales-forms/workload` | Activity leaderboard | `ADMIN`, `SUPER_ADMIN` | Working | A |
| `/admin/sales-forms/templates` | Email template editor | `ADMIN`, `SUPER_ADMIN` | Working | A |
| `/admin/sales-forms/email-logs`, `contact-logs`, `n8n-logs`, `webhook-logs` | Operational logs | `ADMIN`, `SUPER_ADMIN` | Working | A/C |
| `/admin/forms`, `/admin/leads` | Forms config & unified CRM leads | `ADMIN`, `SUPER_ADMIN` | Working | A |
| `/admin/sales` | Sales role landing dashboard | `ADMIN`, `SUPER_ADMIN` | Working | A |
| `/admin/pages`, `/admin/pages/[id]/builder`, `/admin/pages/[id]/versions`, `/admin/builder` | CMS & visual page builder | `ADMIN`, `SUPER_ADMIN` | Working | B |
| `/admin/media`, `/admin/layout`, `/admin/sounds` | Assets, header/footer/theme, sounds | `ADMIN`, `SUPER_ADMIN` | Working (local uploads) | B/C |
| `/admin/blog`, `/admin/blog/[id]`, `/admin/authors`, `/admin/authors/[id]`, `/admin/topics`, `/admin/topics/[id]` | Blog V2 management | `ADMIN`, `SUPER_ADMIN` | Working | B |
| `/admin/whatsapp` | WhatsApp message override registry | `ADMIN`, `SUPER_ADMIN` | Working (placeholder phone) | C |
| `/admin/settings` | Command Center overview | `SUPER_ADMIN` | Working | C |
| `/admin/business`, `/admin/seo` | Corporate metadata & SEO config | `SUPER_ADMIN` | Working | B |
| `/admin/team-access` | Team users & RBAC module matrix | `SUPER_ADMIN` | Working | A |
| `/admin/integrations`, `/admin/notifications`, `/admin/agents`, `/admin/payment`, `/admin/analytics`, `/admin/system-logs` | External adapters & monitoring | `SUPER_ADMIN` | Safe/disabled in Demo | C |
| `/admin/backups` | Local DB backup UI | `SUPER_ADMIN` | Read-only list (restore/delete disabled in Demo) | C |
| `/team/login` | Team portal login | Public | Working (`sales.demo`) | A |
| `/team`, `/team/sales-match`, `/team/forms`, `/team/leads`, `/team/email-logs` | Permission-gated Team portal | `TEAM` | Working | A |
| `/preview/*`, `/builder-preview`, `/test/*`, `/temp/*`, `/draft/*` | Internal debug paths | Blocked (`404`) | Blocked by `middleware.ts` | E |

# Architecture Audit

## Core Stack & Pattern
- **App Router (`app/`):** Route groups `(public)`, `admin`, `team/(portal)`, and `api`.
- **Rendering:** Server Components for DB reads (`prisma`) and SEO metadata; Client Components for interactive forms, page builder, admin spreadsheet/tables, and audio/chat widgets.
- **Mutations:** Primarily Next.js Server Actions (`app/actions/*.ts`, 51 files) plus selected Route Handlers (`app/api/**/*.ts`, 15 endpoints).
- **ORM & DB:** Prisma `5.22.0` generating into `lib/generated/prisma-client`, targeting PostgreSQL.
- **Content Composition:** Database-driven `Page` → `Section` JSON payloads mapped via `components/sections/section-renderer.tsx` and `components/section-kit/registry.ts` (3,086 lines).

## Key Architectural Findings
1. **Dual-table AI configuration drift:** `agent-router.ts` selects provider/model from `AiSettings`, while `ai-router.ts` reads API keys from `AgentSettings`.
2. **Manual B2B Matching:** `searchInternalMatches` in `app/actions/excel-view-actions.ts` performs substring search across `Lead` and `SalesFormSubmission`. No automated complementary reverse-matching engine exists in the original codebase.
3. **Outdated `n8n` URL mapping:** `lib/n8n-client.ts` and `lib/n8n/sales-webhook.ts` rely on `process.env.N8N_BASE_URL` and ignore per-event URL fields present in `IntegrationSettings`.
4. **Legacy + V2 Blog models coexist:** `BlogLegacy`/`AuthorLegacy` remain in schema alongside `BlogPost`/`Author`/`Topic`.
5. **Section library overlap:** `restored/`, `lib/`, `studio/`, `landing/`, `lead-to-meet/`, and `content-system/` share overlapping section types.
6. **Build mode:** `next.config.ts` sets `output: 'standalone'` for Docker deployment.

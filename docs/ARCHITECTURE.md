# Architecture

## Application Layering
- **Routing:** Next.js `16.1.1` App Router (`app/`).
- **Middleware (`middleware.ts`):** Runs before protected routes to block debug/preview routes (`404`), protect `/admin/*`, `/api/admin/*`, `/team/*`, and `/api/team/*`, enforce Master Admin route restrictions, and forward `x-pathname` to server layouts.
- **Server Components:** Fetch PostgreSQL records directly via `lib/prisma.ts` and enforce `getAdminSession()` / `getTeamSession()`.
- **Server Actions (`app/actions/`):** Handle form submissions, CMS mutations, sales match workflow updates, team management, and backups. All sensitive actions call `requireAdmin()` or `requireAdminOrTeam(moduleKey)`.
- **API Route Handlers (`app/api/`):** Handle webhooks (timing-safe secret verification), chat/voice proxies (rate-limited, simulated in Demo Mode), lead APIs, and admin analytics endpoints.
- **Section Rendering (`components/sections/section-renderer.tsx`):** Resolves DB-stored `Section` JSON payloads through `components/section-kit/registry.ts` with fallback rendering and automatic `MediaAsset` alt-text injection.

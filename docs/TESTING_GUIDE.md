# Testing Guide

## Automated Commands
```bash
npm test          # Security & demo-guard tests (node --test tests/*.test.mjs)
npm run typecheck # TypeScript type verification (tsc --noEmit)
npm run lint      # ESLint checks
npm run build     # Next.js production build verification
```

## Manual Verification Checklist (Demo Mode)
1. Unauthenticated visit to `/admin/settings` redirects to `/admin/login`.
2. Unauthenticated request to `/api/admin/analytics/ga4` returns `401`.
3. Unauthenticated request to `/preview/payment` returns `404`.
4. Demo `ADMIN` can access `/admin/sales-forms` and `/admin/pages`, but gets `403` on `/admin/settings` and `/admin/team-access`.
5. Demo `SUPER_ADMIN` can access `/admin/settings`, `/admin/team-access`, `/admin/system-logs`, and `/admin/backups` (restore disabled in Demo Mode).
6. Team user (`sales.demo`) can access permitted `/team/*` routes and is redirected away from `/admin`.
7. Submitting `/forms/sales` persists a new synthetic record and displays it in `/admin/sales-forms/matches`.
8. Chat widget returns a clearly labeled `[DEMO MODE — Simulated Response]` without any API keys.
9. `POST /api/webhooks/n8n` without valid secret returns `503` (unset) or `401` (wrong secret).

# Changelog

All notable changes to the ShivAstra Public Developer Edition are documented here.

## [0.1.0-public-dev] — 2026-12-21
### Added
- Isolated Public Developer Edition copy with clean repository structure (no legacy git history, dumps, or private uploads).
- Isolated Local Demo Environment (`docker-compose.demo.yml`, `Dockerfile.demo`, `.env.demo.example`, `scripts/demo-start.sh`).
- Guarded idempotent synthetic seed (`prisma/seed-demo.ts`) with 6 fictional B2B companies (3 complementary pairs), synthetic leads, CMS pages, blog posts, and local-only demo accounts (`ADMIN`, `SUPER_ADMIN`, `TEAM`).
- Centralized server-side authentication and RBAC (`lib/admin-auth.ts`, `lib/jwt-secret.ts`, `lib/demo-mode.ts`, `lib/rate-limit.ts`).
- Admin login screen (`/admin/login`) restricted to non-production Demo Mode and visible Demo Mode banner.
- Security and configuration unit tests (`tests/security-and-demo.test.mjs`).
- Safe verify-only CI workflow (`.github/workflows/ci.yml`), Dependabot config, issue/PR templates, and full `docs/` documentation suite.

### Security Hardening
- Removed hardcoded JWT fallback secret and enforced minimum 32-character `JWT_SECRET`.
- Hardened `middleware.ts` matcher to protect `/admin/*`, `/team/*`, `/api/admin/*`, `/api/team/*`, and block debug/preview routes.
- Replaced hardcoded admin email role maps and `localStorage` mock role toggle with server-verified sessions.
- Added server-side auth guards across 78+ sensitive Server Actions and `/api/admin/*`, `/api/leads/[id]`, `/api/leads/merge`.
- Removed default `SUPER_ADMIN` fallback actor in `sales-match-actions.ts`.
- Enforced timing-safe webhook secret verification on n8n and ElevenLabs webhooks.
- Fixed Turnstile bypass in `contact.ts` and fail-closed missing-secret behavior in `lib/turnstile.ts`.
- Enforced Razorpay HMAC-SHA256 signature verification on non-demo payment completion and simulated payments in Demo Mode.
- Replaced shell `exec` strings in `BackupManager` and `GitManager` with `execFile` plus path validation and Demo Mode locks.
- Removed `rehypeRaw` on blog detail rendering to mitigate stored XSS.
- Sanitized personal emails, phone numbers, street addresses, and inconsistent domains across source files.
- Added MIME/size allowlist and path-traversal guards on uploads.
- Added sliding-window rate limiting on chat, TTS, STT, and voice session endpoints.

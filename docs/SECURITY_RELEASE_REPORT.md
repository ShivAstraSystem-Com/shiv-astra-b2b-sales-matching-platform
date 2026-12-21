# Security Release Report

## Summary of Remediation (Applied in Release Copy Only)

| Severity | Finding | Remediation Applied | Status |
| --- | --- | --- | --- |
| **CRITICAL** | Original `.git` history leaked OpenAI & Google API key patterns (`6e534f41`) | `.git/` excluded completely; clean history required. **Owner must rotate exposed keys.** | Mitigated in release copy (Owner action required) |
| **CRITICAL** | Missing app-level Admin auth on `/admin/*`, `/api/admin/*`, & 49 Server Actions | Added `lib/admin-auth.ts`, hardened `middleware.ts`, `app/admin/layout.tsx`, `/admin/login`, and guarded 78+ Server Actions + API routes | **Fixed & Verified** |
| **CRITICAL** | `sales-match-actions.ts` defaulted unauthenticated actor to `SUPER_ADMIN` | Replaced fallback with `requireAdminOrTeam('sales_match')` | **Fixed & Verified** |
| **HIGH** | Hardcoded JWT fallback secret (`middleware.ts`, `lib/auth-utils.ts`) | Added `lib/jwt-secret.ts` requiring ≥32-char `JWT_SECRET` | **Fixed & Verified** |
| **HIGH** | Unverified n8n & ElevenLabs webhooks | Added timing-safe `crypto.timingSafeEqual` secret checks (`503` if unset, `401` if invalid) | **Fixed & Verified** |
| **HIGH** | Unverified payment completion (`processPaymentSuccess`) | Enforced Razorpay HMAC-SHA256 verification outside Demo Mode; restricted Demo Mode to `demo` orders only | **Fixed & Verified** |
| **HIGH** | Shell command interpolation in `BackupManager` & `GitManager` | Migrated all `execAsync` calls to `execFile` with strict ID/path validation & Demo Mode locks | **Fixed & Verified** |
| **HIGH** | Turnstile bypass when token omitted & fail-open secret handling | `contact.ts` & `submit-sales-form.ts` always call `verifyTurnstileToken`; fails closed in non-demo mode | **Fixed & Verified** |
| **HIGH** | Stored XSS via `rehypeRaw` on blog detail page | Removed `rehypeRaw` from `ReactMarkdown` | **Fixed & Verified** |
| **MEDIUM** | Missing rate limiting on chat/TTS/STT/voice endpoints | Added `lib/rate-limit.ts` sliding-window limiter returning `429` | **Fixed & Verified** |
| **MEDIUM** | Weak upload validation / path traversal | Added MIME/extension allowlist, 10 MB cap, `path.basename`, resolved-dir check, and `requireAdmin()` | **Fixed & Verified** |
| **MEDIUM** | `BLOCKED_PATHS` bypassed by incomplete `middleware.ts` matcher | Expanded `config.matcher` to cover `/preview`, `/builder-preview`, `/test`, `/temp`, `/draft`, `/api/admin`, `/api/team` | **Fixed & Verified** |
| **MEDIUM** | `localStorage` mock role toggle & hardcoded personal emails/phones/address | Replaced with server-verified role & sanitized 33 source files | **Fixed & Verified** |
| **MEDIUM** | Demo Mode risk in production | `isDemoMode()`, `adminLogin()`, `demo-start.sh`, and `seed-demo.ts` refuse `NODE_ENV=production` and non-local/non-demo DBs | **Fixed & Verified** |
| **LOW** | `cookie` `secure: true` broke local HTTP dev | Set `secure: process.env.NODE_ENV === 'production'` | **Fixed & Verified** |

## Residual Risks / Notes
- In-memory rate limiting (`lib/rate-limit.ts`) is per-instance; use Redis/edge WAF for scaled production deployments.
- Production Admin login requires `TRUST_CLOUDFLARE_ACCESS=true` behind a verified Cloudflare Access tunnel/proxy (or integrating an external OIDC provider).
- Cashfree/Stripe/PhonePe checkout completion handlers require webhook signature implementation before enabling those gateways in production.
- `npm audit` findings (if any from upstream transitive packages) should be monitored via Dependabot.
